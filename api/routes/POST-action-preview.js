const route = async ({ request, reply, api, logger, connections }) => {
  try {
    return await _routeHandler({ request, reply, api, logger, connections });
  } catch (error) {
    logger.error({ error }, "Error");
    return { error: error.message, status: 400 };
  }
};

async function _routeHandler({ request, api, logger, connections }) {
  let properties = request.body.properties;
  logger.info({ request, properties }, "POST from flow action");

  return {
    label_text: "Abandonment Email Template",
    text_preview: "Your abandoned cart configuration stuff here",
    button_text: "Edit Email",
    image_preview: {
      url: null,
      alt: null,
    },
    last_updated_at: null
  };
}
