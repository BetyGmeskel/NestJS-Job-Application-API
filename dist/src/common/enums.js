"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationStatus = exports.Role = void 0;
var Role;
(function (Role) {
    Role["USER"] = "USER";
    Role["ADMIN"] = "ADMIN";
})(Role || (exports.Role = Role = {}));
var ApplicationStatus;
(function (ApplicationStatus) {
    ApplicationStatus["pending"] = "pending";
    ApplicationStatus["approved"] = "approved";
    ApplicationStatus["rejected"] = "rejected";
})(ApplicationStatus || (exports.ApplicationStatus = ApplicationStatus = {}));
//# sourceMappingURL=enums.js.map