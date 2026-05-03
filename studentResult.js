const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Roll No: ", (roll) => {
    rl.question("Enter Student Name: ", (name) => {
        rl.question("Enter marks of 5 subjects (space separated): ", (input) => {

            let marks = input.split(" ").map(Number);

            if (marks.length !== 5) {
                console.log("Please enter exactly 5 marks.");
                rl.close();
                return;
            }

            let total = 0;
            let isPass = true;

            for (let m of marks) {
                if (m < 40) {
                    isPass = false;
                }
                total += m;
            }

            let percentage = total / 5;
            let grade = "";

            if (!isPass) {
                grade = "Fail";
            } else {
                if (percentage >= 75) {
                    grade = "O";
                } else if (percentage >= 60) {
                    grade = "A";
                } else if (percentage >= 50) {
                    grade = "B";
                } else if (percentage >= 40) {
                    grade = "C";
                }
            }

            // Output
            console.log("\n--- Student Result ---");
            console.log("Roll No:", roll);
            console.log("Name:", name);
            console.log("Total Marks:", total);
            console.log("Percentage:", percentage.toFixed(2));
            console.log("Result:", isPass ? "Pass" : "Fail");
            console.log("Grade:", grade);

            rl.close();
        });
    });
});
