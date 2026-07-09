# Completion Status

Completed deliverables are under `Solutions/`.

## Covered Mandatory Assignments

- Design Patterns and Principles: Singleton and Factory Method.
- Algorithms and Data Structures: E-commerce search and financial forecasting.
- PL/SQL: control structures, schema/sample data, and stored procedures.
- JUnit, Mockito, SLF4J: basic assertions, AAA fixtures, Mockito stubbing/verification, and Logback logging.
- Spring Core and Maven: LibraryManagement XML IoC/DI Maven project.
- Spring Data JPA and Hibernate: `orm-learn` Spring Boot JPA project plus JPA/Hibernate/Spring Data JPA notes.
- Spring REST and JWT: hello/country REST endpoints, country lookup, Basic auth, and `/authenticate` JWT response.
- Microservices: account service, loan service, Eureka server, and API gateway.
- React: hands-on 1 through 13 as named app folders.
- Git: hands-on 1 through 5 command guide.
- Angular: cumulative Student Course Portal with components, routing, bindings, lifecycle hooks, directives, pipes, forms, service/DI, guard, HTTP interceptor, NgRx store/effects/selectors, and starter test.
- Upskilling Module 1: HTML5, CSS3, JavaScript, and Bootstrap 5.
- Upskilling Module 2: ANSI SQL using MySQL schema, sample data, and all 25 SQL exercises.
- Upskilling Module 3: Core Java exercise implementations covering the 41 listed topics.

## Verification Done

- Parsed all `package.json`, `angular.json`, `tsconfig*.json`, and Maven `pom.xml` files successfully.
- Built all 13 React apps with `npm install` and `npm run build`.
- Built Angular Student Course Portal with `npm install` and `npm run build`.
- Syntax-checked the Upskilling Community Event Portal JavaScript with `node --check`.
- Parsed the Upskilling `events.json` data file successfully.
- Removed generated `node_modules`, `dist`, and `target` folders after verification.

## Verification Not Run

Java/Maven projects were not executed because this machine currently has no Java runtime and no Maven command on PATH.

Observed environment:

```text
java -version -> Unable to locate a Java Runtime
mvn -version  -> command not found
```
