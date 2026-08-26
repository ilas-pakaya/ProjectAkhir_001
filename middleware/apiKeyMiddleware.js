const db = require('../models');

module.exports = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey) {
    return res.status(401).json({
      status: 'fail',
      message: 'API Key (x-api-key) wajib disertakan pada Header'
    });
  }

  try {
    const ApiKeyModel = db.apiKeys || db.ApiKey;
    
    // Memeriksa API Key pada kolom 'key'
    const validKey = await ApiKeyModel.findOne({ 
      where: { key: apiKey } 
    });

    if (!validKey) {
      return res.status(403).json({
        status: 'fail',
        message: 'API Key tidak valid atau tidak terdaftar'
      });
    }

    next();
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Gagal memverifikasi API Key',
      error: error.message
    });
  }
};