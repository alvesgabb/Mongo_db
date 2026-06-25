const express = require("express");
const mongoose = require("mongoose");
const Receita = require("./models/Receita");
const Admin = require("./models/admin");

const app = express();
app.use(express.json());

const MONGO_URI =
  "mongodb+srv://gabrielenogueiraalves_db_user:gabriele123@cluster0.dnbwo79.mongodb.net/easyfood?retryWrites=true&w=majority";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Conectado ao MongoDB Atlas com sucesso!"))
  .catch((erro) => console.error("Erro ao conectar ao MongoDB:", erro));

app.post("/receitas", async (req, res) => {
  try {
    const novaReceita = new Receita(req.body);
    const receitaSalva = await novaReceita.save();
    res.status(201).json(receitaSalva);
  } catch (erro) {
    res
      .status(400)
      .json({ mensagem: "Erro ao criar receita", erro: erro.message });
  }
});

app.get("/receitas", async (req, res) => {
  try {
    const receitas = await Receita.find();
    res.status(200).json(receitas);
  } catch (erro) {
    res
      .status(500)
      .json({ mensagem: "Erro ao buscar receitas", erro: erro.message });
  }
});

app.get("/receitas/:id", async (req, res) => {
  try {
    const receita = await Receita.findById(req.params.id);
    if (!receita) {
      return res.status(404).json({ mensagem: "Receita não encontrada" });
    }
    res.status(200).json(receita);
  } catch (erro) {
    res
      .status(500)
      .json({ mensagem: "Erro ao buscar receita", erro: erro.message });
  }
});

app.put("/receitas/:id", async (req, res) => {
  try {
    const receitaAtualizada = await Receita.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    if (!receitaAtualizada) {
      return res.status(404).json({ mensagem: "Receita não encontrada" });
    }
    res.status(200).json(receitaAtualizada);
  } catch (erro) {
    res
      .status(400)
      .json({ message: "Erro ao atualizar receita", erro: erro.message });
  }
});

app.delete("/receitas/:id", async (req, res) => {
  try {
    const receitaDeletada = await Receita.findByIdAndDelete(req.params.id);
    if (!receitaDeletada) {
      return res.status(404).json({ mensagem: "Receita não encontrada" });
    }
    res.status(200).json({ mensagem: "Receita removida com sucesso!" });
  } catch (erro) {
    res
      .status(500)
      .json({ mensagem: "Erro ao deletar receita", erro: erro.message });
  }
});

app.post("/admins", async (req, res) => {
  try {
    const novoAdmin = new Admin(req.body);
    const adminSalvo = await novoAdmin.save();
    res.status(201).json(adminSalvo);
  } catch (erro) {
    res
      .status(400)
      .json({ mensagem: "Erro ao criar administrador", erro: erro.message });
  }
});

app.get("/admins", async (req, res) => {
  try {
    const admins = await Admin.find();
    res.status(200).json(admins);
  } catch (erro) {
    res
      .status(500)
      .json({ mensagem: "Erro ao buscar administradores", erro: erro.message });
  }
});

app.get("/admins/:id", async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id);
    if (!admin) {
      return res.status(404).json({ mensagem: "Administrador não encontrado" });
    }
    res.status(200).json(admin);
  } catch (erro) {
    res
      .status(500)
      .json({ mensagem: "Erro ao buscar administrador", erro: erro.message });
  }
});

app.put("/admins/:id", async (req, res) => {
  try {
    const adminAtualizado = await Admin.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true },
    );
    if (!adminAtualizado) {
      return res.status(404).json({ mensagem: "Administrador não encontrado" });
    }
    res.status(200).json(adminAtualizado);
  } catch (erro) {
    res.status(400).json({
      mensagem: "Erro ao atualizar administrador",
      erro: erro.message,
    });
  }
});

app.delete("/admins/:id", async (req, res) => {
  try {
    const adminDeletado = await Admin.findByIdAndDelete(req.params.id);
    if (!adminDeletado) {
      return res.status(404).json({ mensagem: "Administrador não encontrado" });
    }
    res.status(200).json({ mensagem: "Administrador removido com sucesso!" });
  } catch (erro) {
    res
      .status(500)
      .json({ mensagem: "Erro ao deletar administrador", erro: erro.message });
  }
});

// Servidor rodando na porta 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
