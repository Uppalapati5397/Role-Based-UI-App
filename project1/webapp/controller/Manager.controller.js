sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (Controller, UIComponent, MessageBox, MessageToast) {
    "use strict";

    return Controller.extend("project1.controller.Manager", {

        onInit: function () {

            var role = sessionStorage.getItem("role");

           
            if (!role) {
                MessageBox.error("Please Login First");
                UIComponent.getRouterFor(this).navTo("Login");
                return;
            }

           
            if (role !== "ADMIN" && role !== "MANAGER") {
                MessageBox.error("Access Denied! Manager Only");
                UIComponent.getRouterFor(this).navTo("Home");
            }
        },

        onUpdatePassword: function () {

            var uname = this.byId("editUser").getValue().trim();
            var newPwd = this.byId("editPass").getValue().trim();

            if (!uname || !newPwd) {
                MessageBox.error("Please enter Username and Password");
                return;
            }

            var model = this.getOwnerComponent().getModel("users");

            if (!model) {
                MessageBox.error("User model not loaded");
                return;
            }

            var users = model.getProperty("/users");

            if (!users || users.length === 0) {
                MessageBox.error("No users data found");
                return;
            }

          
            var user = users.find(function (u) {
                return u.username === uname;
            });

            if (!user) {
                MessageBox.error("User Not Found");
                return;
            }

           
            user.password = newPwd;
            model.setProperty("/users", users);

            MessageToast.show("Password Updated Successfully");

            
            this.byId("editUser").setValue("");
            this.byId("editPass").setValue("");
        }

    });
});
 