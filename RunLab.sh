# 1. Визначення змінних (ЗАМІНІТЬ НА ВЛАСНІ ДАНІ ПЕРЕД ЗАПУСКОМ)
DOMAIN="yourdomain.com"
EMAIL="your-email@example.com"

PROJECT_NAME="ktor-solid-auto-stack"
mkdir -p $PROJECT_NAME/src/main/kotlin/com/example/controllers
mkdir -p $PROJECT_NAME/src/main/kotlin/com/example/services
mkdir -p $PROJECT_NAME/src/main/kotlin/com/example/repositories
mkdir -p $PROJECT_NAME/src/main/kotlin/com/example/notifications
mkdir -p $PROJECT_NAME/src/main/kotlin/com/example/database
mkdir -p $PROJECT_NAME/nginx

cd $PROJECT_NAME

# 2. Створення build.gradle.kts
cat << 'EOF' > build.gradle.kts
plugins {
    kotlin("jvm") version "2.0.0"
    kotlin("plugin.serialization") version "2.0.0"
    id("com.github.johnrengelman.shadow") version "8.1.1"
    application
}
group = "com.example"
version = "1.0.0"
repositories { mavenCentral() }
dependencies {
    implementation("io.ktor:ktor-server-core-jvm:2.3.12")
    implementation("io.ktor:ktor-server-netty-jvm:2.3.12")
    implementation("io.ktor:ktor-server-content-negotiation-jvm:2.3.12")
    implementation("io.ktor:ktor-serialization-kotlinx-json-jvm:2.3.12")
    implementation("io.insert-koin:koin-ktor:3.5.6")
    implementation("com.github.seratch:kotliquery:1.9.0")
    implementation("com.zaxxer:HikariCP:5.1.0")
    implementation("org.xerial:sqlite-jdbc:3.45.3.0")
    implementation("ch.qos.logback:logback-classic:1.4.14")
}
application { mainClass.set("com.example.ApplicationKt") }
tasks.withType<org.jetbrains.kotlin.gradle.tasks.KotlinCompile>().configureEach { kotlinOptions.jvmTarget = "21" }
tasks.shadowJar { archiveBaseName.set("app"); archiveClassifier.set(""); archiveVersion.set("") }
EOF

echo "rootProject.name = \"$PROJECT_NAME\"" > settings.gradle.kts

# 3. Налаштування Бази Даних SQLite
cat << 'EOF' > src/main/kotlin/com/example/database/DatabaseFactory.kt
package com.example.database
import com.zaxxer.hikari.HikariConfig
import com.zaxxer.hikari.HikariDataSource
import kotliquery.Session
import kotliquery.sessionOf
import javax.sql.DataSource
import java.io.File

object DatabaseFactory {
    lateinit var dataSource: DataSource
        private set

    fun init() {
        File("/app/data").mkdirs()
        val config = HikariConfig().apply {
            driverClassName = "org.xerial.sqlite.jdbc.Driver"
            jdbcUrl = "jdbc:sqlite:/app/data/data.db"
            maximumPoolSize = 10
            isAutoCommit = true
        }
        dataSource = HikariDataSource(config)
        sessionOf(dataSource).use { session ->
            session.run(kotliquery.queryOf(
                "CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL)"
            ).asExecute)
        }
    }
    fun openSession(): Session = sessionOf(dataSource)
}
EOF

# 4. Шар репозиторію (Kotliquery)
cat << 'EOF' > src/main/kotlin/com/example/repositories/UserRepository.kt
package com.example.repositories
import com.example.database.DatabaseFactory
import kotlinx.serialization.Serializable
import kotliquery.queryOf

@Serializable
data class User(val id: String, val email: String, val name: String)

interface UserRepository {
    fun findByEmail(email: String): User?
    fun save(user: User)
}

class KotliqueryUserRepository : UserRepository {
    override fun findByEmail(email: String): User? = DatabaseFactory.openSession().use { session ->
        session.run(queryOf("SELECT id, email, name FROM users WHERE email = :email", mapOf("email" to email)).map { row ->
            User(id = row.string("id"), email = row.string("email"), name = row.string("name"))
        }.asSingle)
    }
    override fun save(user: User) = DatabaseFactory.openSession().use { session ->
        session.run(queryOf("INSERT INTO users (id, email, name) VALUES (:id, :email, :name)", mapOf("id" to user.id, "email" to user.email, "name" to user.name)).asUpdate)
    }
}
EOF

# 5. Шар сповіщень
cat << 'EOF' > src/main/kotlin/com/example/notifications/NotificationService.kt
package com.example.notifications
interface NotificationService { fun sendWelcome(email: String) }
class EmailNotificationService : NotificationService {
    override fun sendWelcome(email: String) { println("[Email] Welcome sent to $email") }
}
EOF

# 6. Шар сервісів (Бізнес-логіка)
cat << 'EOF' > src/main/kotlin/com/example/services/UserService.kt
package com.example.services
import com.example.repositories.UserRepository
import com.example.repositories.User
import com.example.notifications.NotificationService
import java.util.UUID

class UserService(private val userRepository: UserRepository, private val notificationService: NotificationService) {
    fun register(email: String, name: String) {
        if (userRepository.findByEmail(email) != null) throw IllegalArgumentException("User exists!")
        val newUser = User(id = UUID.randomUUID().toString(), email = email, name = name)
        userRepository.save(newUser)
        notificationService.sendWelcome(newUser.email)
    }
}
EOF

# 7. Контролер (HTTP Шар)
cat << 'EOF' > src/main/kotlin/com/example/controllers/UserController.kt
package com.example.controllers
import com.example.services.UserService
import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.request.*
import io.ktor.server.response.*
import kotlinx.serialization.Serializable

@Serializable
data class RegisterRequest(val email: String, val name: String)

class UserController(private val userService: UserService) {
    suspend fun registerUser(call: ApplicationCall) {
        val request = call.receive<RegisterRequest>()
        try {
            userService.register(request.email, request.name)
            call.respond(HttpStatusCode.Created, mapOf("status" to "Success!"))
        } catch (e: Exception) {
            call.respond(HttpStatusCode.BadRequest, mapOf("error" to e.message))
        }
    }
}
EOF

# 8. Точка входу Application.kt
cat << 'EOF' > src/main/kotlin/com/example/Application.kt
package com.example
import com.example.controllers.UserController
import com.example.database.DatabaseFactory
import com.example.notifications.EmailNotificationService
import com.example.notifications.NotificationService
import com.example.repositories.KotliqueryUserRepository
import com.example.repositories.UserRepository
import com.example.services.UserService
import io.ktor.http.*
import io.ktor.serialization.kotlinx.json.*
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.plugins.contentnegotiation.*
import io.ktor.server.response.*
import io.ktor.server.routing.*
import org.koin.dsl.module
import org.koin.ktor.plugin.Koin
import org.koin.ktor.ext.inject

val appModule = module {
    single<UserRepository> { KotliqueryUserRepository() }
    single<NotificationService> { EmailNotificationService() }
    single { UserService(get(), get()) }
    single { UserController(get()) }
}
fun main() {
    DatabaseFactory.init()
    embeddedServer(Netty, port = 8080, host = "0.0.0.0", module = Application::module).start(wait = true)
}
fun Application.module() {
    install(ContentNegotiation) { json() }
    install(Koin) { modules(appModule) }
    val userController by inject<UserController>()
    routing {
        get("/health") { call.respond(HttpStatusCode.OK, mapOf("status" to "UP")) }
        post("/register") { userController.registerUser(call) }
    }
}
EOF

echo "build" > .dockerignore

# 9. Створення Dockerfile для Ktor
cat << 'EOF' > Dockerfile
FROM eclipse-temurin:21-jdk-jammy AS build
WORKDIR /home/gradle/project
COPY build.gradle.kts settings.gradle.kts ./
COPY src ./src
RUN ./gradlew shadowJar --no-daemon

FROM eclipse-temurin:21-jre-jammy
WORKDIR /app
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*
RUN mkdir -p /app/data
COPY --from=build /home/gradle/project/build/libs/app.jar /app/app.jar
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --retries=3 CMD curl -f http://localhost:8080/health || exit 1
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
EOF

# 10. Конфігурація шаблону Nginx
cat << EOF > nginx/nginx.conf
server {
    listen 80;
    server_name $DOMAIN;

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        return 301 https://\$host\$request_uri;
    }
}

server {
    listen 443 ssl;
    server_name $DOMAIN;

    ssl_certificate /etc/letsencrypt/live/$DOMAIN/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/$DOMAIN/privkey.pem;

    location / {
        proxy_pass http://ktor-app:8080;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

# 11. Створення інфраструктурного docker-compose.yml
cat << 'EOF' > docker-compose.yml
version: '3.8'

services:
  ktor-app:
    build: .
    container_name: ktor_backend
    expose:
      - "8080"
    volumes:
      - sqlite_data:/app/data
    restart: always

  nginx:
    image: nginx:alpine
    container_name: nginx_proxy
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/conf.d/default.conf:ro
      - certbot_etc:/etc/letsencrypt
      - certbot_var:/var/lib/letsencrypt
      - certbot_www:/var/www/certbot
    depends_on:
      - ktor-app
    restart: always

  certbot:
    image: certbot/certbot
    container_name: certbot_ssl
    volumes:
      - certbot_etc:/etc/letsencrypt
      - certbot_var:/var/lib/letsencrypt
      - certbot_www:/var/www/certbot
    entrypoint: "/bin/sh -c 'trap exit TERM; while :; do certbot renew; sleep 12h & wait $${!}; done;'"

volumes:
  sqlite_data:
  certbot_etc:
  certbot_var:
  certbot_www:
  nginx_data:
EOF

echo "🔒 Створення тимчасового SSL сертифіката для початкового старту Nginx..."
docker compose run --entrypoint \
  "sh -c 'mkdir -p /etc/letsencrypt/live/$DOMAIN && \
   openssl req -x509 -nodes -newkey rsa:2048 -days 1\
   -keyout /etc/letsencrypt/live/$DOMAIN/privkey.pem \
   -out /etc/letsencrypt/live/$DOMAIN/fullchain.pem \
   -subj \"/CN=localhost\"'" certbot

echo "🌐 Тимчасовий запуск Nginx для проходження HTTP Challenge..."
docker compose up -d nginx

echo "🗑️ Видалення тимчасового сертифіката..."
docker compose run --entrypoint "rm -rf /etc/letsencrypt/live/$DOMAIN" certbot

echo "🔑 Отримання справжнього сертифіката Let's Encrypt..."
docker compose run --entrypoint \
  "certbot certonly --webroot -w /var/www/certbot \
   --email $EMAIL --agree-tos --no-eff-email \
   -d $DOMAIN" certbot

echo "🏁 Перезапуск та фінальний підйом усього виробничого стеку..."
docker compose up -d --build

echo "===================================================================="
echo "🎉 Готово! Процес завершено автоматично."
echo "🔗 Ваш захищений Ktor-сервер працює тут: https://$DOMAIN"
echo "===================================================================="
