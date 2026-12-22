const weatherHandler = require("../src/handlers/weather");

describe("weatherHandler", () => {

    test("location未指定", async () => {

        await expect(
            weatherHandler.handleWeather("", "mock")
        ).rejects.toThrow("location is required");

    });

    test("Tokyo", async () => {

        const response = await weatherHandler.handleWeather("Tokyo", "mock");

        expect(response.weather)
            .toBe("Sunny");

    });

});
