//funcion para calculo de fecha limite
const getCommentLimitDate = () => {
  const maxMonths = parseInt(process.env.COMMENT_MAX_MONTHS_OLD, 10) || 3;
  const limitDate = new Date();
  limitDate.setMonth(limitDate.getMonth() - maxMonths);
  return limitDate;
};

module.exports = { getCommentLimitDate };