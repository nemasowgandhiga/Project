const dotenv = require("dotenv");

dotenv.config();

function resolveEnvPlaceholders(content) {
  return content.replace(/\$\{([A-Z0-9_]+)\}/g, (_, key) => {
    return process.env[key] ?? `\${${key}}`;
  });
}

module.exports = { resolveEnvPlaceholders };
