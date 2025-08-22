"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prompt_controller_1 = require("../controller/prompt.controller");
const router = (0, express_1.Router)();
router.post('/', prompt_controller_1.extractData);
exports.default = router;
//# sourceMappingURL=prompt.route.js.map