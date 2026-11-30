FROM gradle:8.6.0-jdk17 AS build
WORKDIR /app
COPY . .
RUN ./gradlew --no-daemon clean jar

FROM ibm-semeru-runtimes:open-17-jre-focal
ENV PORT=10000
EXPOSE 10000
COPY --from=build /app/build/libs/secret-hitler-online-cn.jar /secret-hitler-online-cn.jar
CMD ["java", "-jar", "/secret-hitler-online-cn.jar"]
