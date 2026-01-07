import {
  addCardService,
  deleteCardService,
  getAllCardService,
} from "../services/card.service.js";

export const addCardController = async (req, res) => {
  try {
    const cardDetails = req.body;
    const savedCard = await addCardService(cardDetails);
    if (!savedCard)
      res.status(401).json({
        message: "Card Didn't save Successfully",
      });

    res.status(201).json({
      message: "Card Saved Successfully",
      data: savedCard,
    });
  } catch (error) {
    console.error(error);
  }
};

export const getAllCardController = async (req, res) => {
  try {
    const allCards = await getAllCardService();
    if (!allCards)
      res.status(404).json({
        message: "No Cards Found!",
      });
    res.status(200).json({
      message: "Cards Fetched Successfully",
      data: allCards,
    });
  } catch (error) {
    console.error(error);
  }
};

export const updateCardContainer = async (req, res) => {
  try {
    const { cardId, cardDetails } = req.body;
    const updatedCard = await updateCardContainer(cardId, cardDetails);
    res.status(200).json({
      message: "Card Updated Successfully",
      data: updatedCard,
    });
  } catch (error) {
    console.error(error);
  }
};

export const deleteCardController = async (req, res) => {
  try {
    const  cardId  = req.params.cardId;
    console.log(cardId);
    await deleteCardService(cardId);
    res.status(200).json({
      message: "Card deleted successfully",
    });
  } catch (error) {
    console.error(error);
  }
};
