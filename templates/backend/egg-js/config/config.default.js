'use strict';

module.exports = (appInfo) => {
  const config = {};

  config.keys = process.env.APP_KEYS || `${appInfo.name}_starter_session_key`;

  config.security = {
    csrf: {
      enable: false,
    },
  };

  return config;
};
