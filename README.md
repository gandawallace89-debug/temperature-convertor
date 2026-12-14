# temperature-convertor
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
        <link rel ="stylesheet" type="text/css" href="style.css">
    </head>
    <body>
        <form>
            <h1>Temperature convertor:</h1>
            <input type = "number" id = "textbox" value = "0"><br>

            <input type = "radio" id = "toFahrenheit" name = "unit">
            <label for = "toFahrenheit">celsius ➡️ fahrenheit</label><br>

            <input type = "radio" id = "toCelsius" name = "unit">
            <label for = "toCelsius">fahrenheit ➡️ celsius</label><br>

            <button type = "button" id = "convert" onclick="convertTemperature()">convert</button><br>
            <p id = "result"></p>

        </form>
    </body>
    <script src="practice.js"></script>
</html>
