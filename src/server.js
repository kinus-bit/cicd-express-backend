require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(
        `${process.env.API_NAME} running in ${process.env.NODE_ENV} mode`
    );
})