import Karyawan from "../models/KaryawanModels.js";

export const getKaryawans = async (req, res) => {
  try {
    const response = await Karyawan.findAll();
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getKaryawansById = async (req, res) => {
  try {
    const response = await Karyawan.findOne({
      where: {
        id: req.params.id,
      },
    });
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const createKaryawans = async (req, res) => {
  const { idkary, namakary, jeniskelamin, pendidikan } = req.body;

  try {
    // 1. Cek apakah idkary sudah ada di database
    const existingKaryawan = await Karyawan.findOne({
      where: {
        idkary: idkary,
      },
    });

    if (existingKaryawan) {
      return res
        .status(400)
        .json({ msg: "ID Karyawan sudah terdaftar, gunakan ID lain!" });
    }

    // 2. Jika belum ada, buat karyawan baru
    await Karyawan.create({
      idkary,
      namakary,
      jeniskelamin,
      pendidikan,
    });

    res.status(201).json({ msg: "Created Karyawan" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const updateKaryawans = async (req, res) => {
  const { idkary, namakary, jeniskelamin, pendidikan } = req.body;

  try {
    // Cek apakah idkary yang diubah bentrok dengan milik karyawan lain
    if (idkary) {
      const existingKaryawan = await Karyawan.findOne({
        where: {
          idkary: idkary,
        },
      });

      if (existingKaryawan && existingKaryawan.id !== parseInt(req.params.id)) {
        return res
          .status(400)
          .json({ msg: "ID Karyawan sudah digunakan oleh karyawan lain!" });
      }
    }

    await Karyawan.update(
      { idkary, namakary, jeniskelamin, pendidikan },
      {
        where: {
          id: req.params.id,
        },
      }
    );

    res.status(200).json({ msg: "Updated Karyawan" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const deleteKaryawans = async (req, res) => {
  try {
    await Karyawan.destroy({
      where: {
        id: req.params.id,
      },
    });
    res.status(200).json({ msg: "Deleted Karyawan" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};