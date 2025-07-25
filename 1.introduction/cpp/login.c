#include <stdio.h>
#include <string.h>

int main() {
    char username[100];
    char password[100];

    const char correctUser[] = "admin";
    const char correctPass[] = "superSecret123";

    printf("=== Welcome to MyApp v1.0 ===\n\n");

    printf("Username: ");
    scanf("%s", username);

    printf("Password: ");
    scanf("%s", password);

    if (strcmp(username, correctUser) == 0 && strcmp(password, correctPass) == 0) {
        printf("\n Login successful! Welcome, %s.\n", username);
    } else {
        printf("\n Invalid credentials. Try again.\n");
    }

    printf("\n(Press Enter to exit...)");
    getchar(); // to consume leftover newline
    getchar(); // wait for user to hit Enter
    return 0;
}
