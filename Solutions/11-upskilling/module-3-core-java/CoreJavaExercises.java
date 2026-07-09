import java.io.IOException;
import java.lang.reflect.Method;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.time.Year;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class CoreJavaExercises {
    public static void main(String[] args) throws Exception {
        helloWorld();
        calculator(10, 5);
        evenOdd(7);
        leapYear(2028);
        multiplicationTable(5);
        dataTypes();
        typeCasting();
        operatorPrecedence();
        grade(86);
        numberGuessingDemo();
        System.out.println("Factorial: " + factorial(5));
        System.out.println("Overload int: " + add(2, 3));
        System.out.println("Overload double: " + add(2.5, 3.2));
        System.out.println("Fibonacci: " + fibonacci(8));
        arraySumAverage();
        System.out.println(reverse("community"));
        System.out.println(isPalindrome("level"));
        carDemo();
        inheritanceDemo();
        interfaceDemo();
        tryCatchDemo();
        customExceptionDemo(21);
        fileWriteReadDemo();
        arrayListDemo();
        hashMapDemo();
        threadDemo();
        lambdaDemo();
        streamDemo();
        recordsDemo();
        patternMatchingDemo("hello");
        moduleExerciseNote();
        bytecodeExerciseNote();
        reflectionDemo();
        executorCallableDemo();
        System.out.println("JDBC, socket, HTTP, virtual thread methods are included but not invoked by default.");
    }

    static void helloWorld() { System.out.println("Hello, World!"); }
    static void calculator(int a, int b) { System.out.println(a + b); System.out.println(a - b); System.out.println(a * b); System.out.println(a / b); }
    static void evenOdd(int n) { System.out.println(n % 2 == 0 ? "Even" : "Odd"); }
    static void leapYear(int year) { System.out.println(Year.isLeap(year)); }
    static void multiplicationTable(int n) { for (int i = 1; i <= 10; i++) System.out.println(n + " x " + i + " = " + (n * i)); }
    static void dataTypes() { int i = 10; double d = 20.5; char c = 'A'; boolean ok = true; System.out.println(i + ", " + d + ", " + c + ", " + ok); }
    static void typeCasting() { double d = 9.7; int i = (int) d; double again = i; System.out.println(i + ", " + again); }
    static void operatorPrecedence() { System.out.println(10 + 5 * 2 - 3); }
    static void grade(int marks) { System.out.println(marks >= 90 ? "A" : marks >= 75 ? "B" : marks >= 60 ? "C" : "D"); }
    static void numberGuessingDemo() { int answer = new Random(1).nextInt(10) + 1; System.out.println("Generated number for demo: " + answer); }
    static long factorial(int n) { long result = 1; for (int i = 2; i <= n; i++) result *= i; return result; }
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }
    static int fibonacci(int n) { return n <= 1 ? n : fibonacci(n - 1) + fibonacci(n - 2); }
    static void arraySumAverage() { int[] values = {10, 20, 30}; int sum = Arrays.stream(values).sum(); System.out.println("Sum=" + sum + ", Avg=" + sum / (double) values.length); }
    static String reverse(String text) { return new StringBuilder(text).reverse().toString(); }
    static boolean isPalindrome(String text) { return text.equalsIgnoreCase(reverse(text)); }

    static class Car {
        String brand; String model; int year;
        Car(String brand, String model, int year) { this.brand = brand; this.model = model; this.year = year; }
        void displayDetails() { System.out.println(brand + " " + model + " " + year); }
    }
    static void carDemo() { new Car("Honda", "City", 2025).displayDetails(); }

    static class Animal { void sound() { System.out.println("Animal sound"); } }
    static class Dog extends Animal { @Override void sound() { System.out.println("Dog barks"); } }
    static void inheritanceDemo() { new Dog().sound(); }

    interface Playable { void play(); }
    static class Guitar implements Playable { public void play() { System.out.println("Playing guitar"); } }
    static class Piano implements Playable { public void play() { System.out.println("Playing piano"); } }
    static void interfaceDemo() { List.of(new Guitar(), new Piano()).forEach(Playable::play); }

    static void tryCatchDemo() { try { System.out.println(10 / 0); } catch (ArithmeticException ex) { System.out.println("Cannot divide by zero"); } }

    static class InvalidAgeException extends Exception { InvalidAgeException(String message) { super(message); } }
    static void customExceptionDemo(int age) throws InvalidAgeException { if (age < 18) throw new InvalidAgeException("Age must be 18+"); System.out.println("Valid age"); }

    static void fileWriteReadDemo() throws IOException {
        Path path = Path.of("output.txt");
        Files.writeString(path, "Core Java file exercise");
        System.out.println(Files.readString(path));
        Files.deleteIfExists(path);
    }

    static void arrayListDemo() { ArrayList<String> names = new ArrayList<>(List.of("Alice", "Bob")); names.add("Charlie"); System.out.println(names); }
    static void hashMapDemo() { Map<Integer, String> students = new HashMap<>(); students.put(1, "Alice"); students.put(2, "Bob"); System.out.println(students); }
    static void threadDemo() throws InterruptedException { Thread a = new Thread(() -> System.out.println("Thread A")); Thread b = new Thread(() -> System.out.println("Thread B")); a.start(); b.start(); a.join(); b.join(); }
    static void lambdaDemo() { List<String> names = new ArrayList<>(List.of("Zara", "Aman", "Meera")); names.sort((a, b) -> a.compareToIgnoreCase(b)); System.out.println(names); }
    static void streamDemo() { List.of(1, 2, 3, 4, 5, 6).stream().filter(n -> n % 2 == 0).forEach(System.out::println); }
    record Person(String name, int age) {}
    static void recordsDemo() { System.out.println(new Person("Manish", 22)); }
    static void patternMatchingDemo(Object value) { String result = switch (value) { case Integer i -> "Integer " + i; case String s -> "String " + s; default -> "Unknown"; }; System.out.println(result); }

    static void jdbcReadDemo() throws Exception {
        try (Connection connection = DriverManager.getConnection("jdbc:mysql://localhost:3306/test", "root", "root");
             Statement statement = connection.createStatement();
             ResultSet rs = statement.executeQuery("select id, name from students")) {
            while (rs.next()) System.out.println(rs.getInt("id") + " " + rs.getString("name"));
        }
    }

    static void jdbcInsertUpdateDemo(Connection connection) throws Exception {
        try (PreparedStatement insert = connection.prepareStatement("insert into students(id, name) values (?, ?)")) {
            insert.setInt(1, 1); insert.setString(2, "Alice"); insert.executeUpdate();
        }
        try (PreparedStatement update = connection.prepareStatement("update students set name=? where id=?")) {
            update.setString(1, "Alice Johnson"); update.setInt(2, 1); update.executeUpdate();
        }
    }

    static void jdbcTransferDemo(Connection connection, int from, int to, double amount) throws Exception {
        connection.setAutoCommit(false);
        try {
            try (PreparedStatement debit = connection.prepareStatement("update accounts set balance = balance - ? where id = ? and balance >= ?")) {
                debit.setDouble(1, amount); debit.setInt(2, from); debit.setDouble(3, amount);
                if (debit.executeUpdate() != 1) throw new IllegalStateException("Insufficient funds");
            }
            try (PreparedStatement credit = connection.prepareStatement("update accounts set balance = balance + ? where id = ?")) {
                credit.setDouble(1, amount); credit.setInt(2, to); credit.executeUpdate();
            }
            connection.commit();
        } catch (Exception ex) {
            connection.rollback();
            throw ex;
        } finally {
            connection.setAutoCommit(true);
        }
    }

    static void moduleExerciseNote() { System.out.println("Module exercise: create modules com.greetings and com.utils with module-info.java exports/requires."); }

    static void tcpChatNote() { System.out.println("TCP chat exercise: use ServerSocket.accept() and Socket streams for client/server messages."); }

    static void httpClientDemo() throws Exception {
        HttpRequest request = HttpRequest.newBuilder(URI.create("https://api.github.com")).GET().build();
        HttpResponse<String> response = HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.statusCode());
    }

    static void bytecodeExerciseNote() { System.out.println("Compile with javac, inspect with javap -c CoreJavaExercises, decompile with CFR/JD-GUI."); }

    static void reflectionDemo() throws Exception {
        Method method = CoreJavaExercises.class.getDeclaredMethod("reverse", String.class);
        System.out.println(method.invoke(null, "reflect"));
    }

    static void virtualThreadsDemo() throws InterruptedException {
        List<Thread> threads = new ArrayList<>();
        for (int i = 0; i < 100_000; i++) {
            threads.add(Thread.startVirtualThread(() -> {}));
        }
        for (Thread thread : threads) thread.join();
        System.out.println("Virtual threads completed: " + threads.size());
    }

    static void executorCallableDemo() throws Exception {
        ExecutorService executor = Executors.newFixedThreadPool(2);
        try {
            List<Callable<Integer>> tasks = List.of(() -> 10, () -> 20, () -> 30);
            for (Future<Integer> future : executor.invokeAll(tasks)) {
                System.out.println(future.get());
            }
        } finally {
            executor.shutdown();
        }
    }
}
