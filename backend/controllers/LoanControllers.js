import Loan from "../models/LoanModels.js";

export const getLoans = async (req, res) => {
  try {
    const response = await Loan.findAll();
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getLoanById = async (req, res) => {
  try {
    const response = await Loan.findOne({
      where: {
        id: req.params.id,
      },
    });
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const createLoan = async(req, res) => {
    try {
         await Loan.create(req.body);
        res.status(201).json({msg: "Created Loan"});
        
    } catch (error) {
        console.log(error.message);
    }
}

export const updateLoan = async(req, res) => {
    try {
         await Loan.update(req.body, {
            where: {
                id:req.params.id
            }
         });
        res.status(200).json({msg: "Updated Loan"});
        
    } catch (error) {
        console.log(error.message);
    }
}

export const deleteLoan = async (req, res) => {
  try {
    await Loan.destroy({
      where: {
        id: req.params.id,
      },
    });
    res.status(200).json({ msg: "Deleted Loan" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};