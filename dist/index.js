"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const axios_1 = __importDefault(require("axios"));
const app = (0, express_1.default)();
const port = 3000;
app.use(express_1.default.json());
const LIST_URL = "https://restcountries.com/v3.1/all";
const NAME_URL = "https://restcountries.com/v3.1/name/{name}";
app.get('/listar', async (req, res) => {
    try {
        const { data } = await axios_1.default.get(`${LIST_URL}`);
        res.json(data);
    }
    catch (error) {
        console.log(error);
        res.status(400).json({ error: "Erro ao buscar" });
    }
});
app.get('/listar.name/:name', async (req, res) => {
    try {
        const { name } = req.params;
        const { data } = await axios_1.default.get(`${NAME_URL}/name/${name}`);
        res.json(data);
    }
    catch (error) {
        console.log(error);
        res.status(400).json({ error: "Erro ao buscar" });
    }
});
app.listen(port, () => {
    console.log("Rodando na porta:" + port);
});
//# sourceMappingURL=index.js.map