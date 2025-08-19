import express, {Request, Response} from 'express'
import axios from 'axios'
const app = express()
const port: number = 3000
app.use(express.json())

const LIST_URL = "https://restcountries.com/v3.1/all"
const NAME_URL = "https://restcountries.com/v3.1/name/{name}"

app.get('/listar', async (req: Request, res: Response) => {
    try{
        const {data}= await axios.get(`${LIST_URL}`)
        res.json(data)
    }catch(error){
        console.log(error)
        res.status(400).json({error: "Erro ao buscar"})
    }
})

app.get('/listar.name/:name', async (req: Request, res: Response) => {
    try{
        const {name} = req.params
        const {data}= await axios.get(`${NAME_URL}/name/${name}`)
        res.json(data)
    }catch(error){
        console.log(error)
        res.status(400).json({error: "Erro ao buscar"})
    }
})


app.listen(port, () => {
    console.log("Rodando na porta:" + port)
})
