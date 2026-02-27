sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/m/MessageBox"
], function (Controller, UIComponent, MessageBox) {
    "use strict";

    return Controller.extend("project1.controller.User", {

        onInit: function () {

            var role = sessionStorage.getItem("role");

            
            if (!role) {
                MessageBox.error("Please Login First");
                UIComponent.getRouterFor(this).navTo("Login");
                return;
            }

            
        },

        
        goAdmin: function () {

            var role = sessionStorage.getItem("role");

            if (role === "USER") {
                MessageBox.error("Access Denied! Admin Only");
            } else {
                UIComponent.getRouterFor(this).navTo("Admin");
            }
        },

       
        goManager: function () {

            var role = sessionStorage.getItem("role");

            if (role === "USER") {
                MessageBox.error("Access Denied! Manager Only");
            } else {
                UIComponent.getRouterFor(this).navTo("Manager");
            }
        }

    });
});
