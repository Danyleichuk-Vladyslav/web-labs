console.log("Інструкція до функції triangle:");
console.log("Допустимі типи: 'leg', 'hypotenuse', 'adjacent angle', 'opposite angle', 'angle'");

function triangle(val1, type1, val2, type2) {
    if (val1 <= 0 || val2 <= 0) {
        console.log("Zero or negative input");
        return "Zero or negative input";
    }

    const toRad = (deg) => deg * (Math.PI / 180);
    const toDeg = (rad) => rad * (180 / Math.PI);

    let a, b, c, alpha, beta;
    const validTypes = ["leg", "hypotenuse", "adjacent angle", "opposite angle", "angle"];

    if (!validTypes.includes(type1) || !validTypes.includes(type2)) {
        console.log("Помилка: перечитайте інструкцію");
        return "failed";
    }

    const data = { [type1]: val1, [type2]: val2 };

    try {
        if (type1 === "leg" && type2 === "leg") {
            a = val1; b = val2;
            c = Math.sqrt(a * a + b * b);
            alpha = toDeg(Math.atan(a / b));
            beta = 90 - alpha;
        } 
        else if (data["leg"] && data["hypotenuse"]) {
            a = data["leg"]; c = data["hypotenuse"];
            if (a >= c) {
                console.log("Invalid input data");
                return "Invalid input data";
            }
            b = Math.sqrt(c * c - a * a);
            alpha = toDeg(Math.asin(a / c));
            beta = 90 - alpha;
        }
        else if (data["leg"] && data["adjacent angle"]) {
            a = data["leg"]; beta = data["adjacent angle"];
            if (beta >= 90 || beta <= 0) return "Invalid input data";
            alpha = 90 - beta;
            c = a / Math.cos(toRad(beta));
            b = Math.sqrt(c * c - a * a);
        }
        else if (data["leg"] && data["opposite angle"]) {
            a = data["leg"]; alpha = data["opposite angle"];
            if (alpha >= 90 || alpha <= 0) return "Invalid input data";
            beta = 90 - alpha;
            c = a / Math.sin(toRad(alpha));
            b = Math.sqrt(c * c - a * a);
        }
        else if (data["hypotenuse"] && data["angle"]) {
            c = data["hypotenuse"]; alpha = data["angle"];
            if (alpha >= 90 || alpha <= 0) return "Invalid input data";
            beta = 90 - alpha;
            a = c * Math.sin(toRad(alpha));
            b = c * Math.cos(toRad(alpha));
        }
        else {
            return "failed";
        }

        // Перевірка на "занадто малі" кути (наприклад, менше 0.1 градуса)
        // Це виправить проблему, про яку каже викладач
        if (alpha < 0.1 || beta < 0.1) {
            console.log("Angle is too small, triangle is almost a line");
            return "Invalid input data";
        }

        if (!(a + b > c && a + c > b && b + c > a)) {
            console.log("Invalid input data");
            return "Invalid input data";
        }

        console.log(`a = ${a}`);
        console.log(`b = ${b}`);
        console.log(`c = ${c}`);
        console.log(`alpha = ${alpha}`);
        console.log(`beta = ${beta}`);

        return "success";

    } catch (e) {
        return "failed";
    }
}
