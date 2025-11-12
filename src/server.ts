import express from "express";
import {PORT} from "./configurations/appConfig.ts";
import {errorHandler} from "./errorHandler/errorHandler.ts";
import {bookRouter} from "./routers/bookRouter.ts";

export const launchServer = () => {
    const app = express();

    //================================Middleware=======================================

    app.use(express.json());


    //==================================Routers========================================

    app.use("/api", bookRouter);

    app.use((req, res) => {
        res.status(404).send("Page not found");
    })

    //================================ErrorHandler=====================================
    app.use(errorHandler);
    app.listen(PORT, () => {
        console.log(`Server runs at http://localhost:${PORT}`);
    })
}