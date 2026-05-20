export const logger = {
  error(message, metadata) {
    if (metadata) {
      console.error(message, metadata);
      return;
    }

    console.error(message);
  },

  info(message, metadata) {
    if (metadata) {
      console.log(message, metadata);
      return;
    }

    console.log(message);
  },
};
