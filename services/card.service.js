import Card from "../models/blog.model.js";

export const addCardService = async (cardDetails) => {
  try {
    const newCard = await Card.create(cardDetails);
    return newCard;
  } catch (error) {
    console.error(error);
  }
};

export const getAllCardService = async () => {
  try {
    const allCards = await Card.find();
    return allCards;
  } catch (error) {
    console.error(error);
  }
};

export const updateCardService = async (cardId, cardDetails) => {
  try {
    const updatedCard = await Card.findOneAndUpdate(
      { _id: cardId },
      cardDetails,
      { new: true }
    );
    return updatedCard;
  } catch (error) {
    console.error(error);
  }
};

export const deleteCardService = async (cardId) => {
  try {
    const deletedCard = Card.findByIdAndDelete(cardId);
    return deletedCard;
  } catch (error) {
    console.error(error);
  }
};
