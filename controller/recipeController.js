const db = require('../models');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

exports.getAllUsers = async (req, res) => {
  try {
    const ApiKeyModel = db.apiKeys || db.ApiKey;
    const users = await ApiKeyModel.findAll({
      attributes: ['id', 'nama', 'email', 'key', 'is_active'] // Menyembunyikan password
    });

    res.status(200).json({
      status: 'success',
      total_data: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

exports.getAllRecipes = async (req, res) => {
  try {
    const data = await (db.recipes || db.Recipe).findAll();
    res.status(200).json({
      status: 'success',
      total_data: data.length,
      data: data
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil data resep',
      error: error.message
    });
  }
};

exports.getRecipeById = async (req, res) => {
  try {
    const { id } = req.params;
    const recipe = await (db.recipes || db.Recipe).findByPk(id);

    if (!recipe) {
      return res.status(404).json({
        status: 'fail',
        message: `Resep dengan ID ${id} tidak ditemukan`
      });
    }

    res.status(200).json({
      status: 'success',
      data: recipe
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Gagal mengambil detail resep',
      error: error.message
    });
  }
};

exports.registerUser = async (req, res) => {
  try {
    const nama = req.body.nama || req.body.name;
    const { email, password } = req.body;

    if (!nama || !email || !password) {
      return res.status(400).json({
        status: 'fail',
        message: 'Nama, email, dan password wajib diisi'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const generatedApiKey = 'rsp_' + crypto.randomBytes(16).toString('hex');
    const ApiKeyModel = db.apiKeys || db.ApiKey;

    if (ApiKeyModel && ApiKeyModel.sync) {
      await ApiKeyModel.sync({ alter: true });
    }

    const newUserKey = await ApiKeyModel.create({
      nama: nama,
      email: email,
      password: hashedPassword,
      key: generatedApiKey,
      is_active: true
    });

    res.status(201).json({
      status: 'success',
      message: 'Registrasi berhasil',
      data: {
        id: newUserKey.id,
        nama: newUserKey.nama,
        email: newUserKey.email,
        apiKey: newUserKey.key
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Gagal melakukan registrasi ke database',
      error: error.message
    });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 'fail',
        message: 'Email dan password wajib diisi'
      });
    }

    const ApiKeyModel = db.apiKeys || db.ApiKey;
    const user = await ApiKeyModel.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({
        status: 'fail',
        message: 'Email tidak terdaftar'
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        status: 'fail',
        message: 'Password salah'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Login berhasil',
      data: {
        id: user.id,
        nama: user.nama,
        email: user.email,
        apiKey: user.key
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Gagal melakukan login',
      error: error.message
    });
  }
};