'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataType) => {
  class likes extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  } 
    likes.init({
      id: {
        allowNull: false,
        primaryKey: true,
        type: DataType.UUID
   },

      postId:{
        type: sequelize.UUID,
        references: { model: "postTables",keys:"id"},
        onDelete: "CASCADE",
        onUpdate: 'CASCADE'
  }, 
    
    numberofLikes: DataType.INTEGER,
    email: DataType.STRING
  }, {
    sequelize,
    modelName: 'likes',
  });
  return likes;
};