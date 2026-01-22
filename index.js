import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

let szinek = [
    { id:1, nev:"peachpuff", kod:"#ff8411" },
    { id:2, nev:"cornflowerblue", kod:"#6495ed" }
]
let nextId = 3;

function postSzin(req, res) {
    let { nev, kod } = req.body;
    if (nev && kod) {
        let ujSzin = { id:nextId, nev:nev, kod:kod }; nextId++;
        szinek.push(ujSzin);
        res.status(201).send(ujSzin);
    } else res.status(400).send({ error: "Hiányzó paraméterek!" });
}

function putSzin(req, res) {
    let i = szinek.findIndex(x => x.id == req.params.id);
    if (i != -1) {
        let { nev, kod } = req.body;
        if (nev && kod) {
            let modSzin = { id:szinek[i].id, nev:nev, kod:kod }
            szinek[i] = modSzin;
            res.send(modSzin);
        } else res.status(400).send({ error: "Hiányzó paraméterek!" });
    } else res.status(404).send({ error: "Nem létező ID!" });
}

function deleteSzin(req, res) {
    let i = szinek.findIndex(x => x.id == req.params.id);
    if (i != -1) {
        let delSzin = szinek.splice(i, 1);
        res.send(delSzin[0]);
    } else res.status(404).send({ error: "Nem létező ID!" });
}

app.get("/", (req, res) => res.send("<h1>Színek v1.0.0</h1>"));
app.get("/szinek", (req, res) => res.send(szinek));
app.post("/szin", postSzin);
app.put("/szin/:id", putSzin);
app.delete("/szin/:id", deleteSzin);

app.listen(88, err => { console.log(err ? err : "Server on :88"); });