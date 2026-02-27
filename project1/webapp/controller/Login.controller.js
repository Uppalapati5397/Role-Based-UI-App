sap.ui.define([
 "sap/ui/core/mvc/Controller",
 "sap/ui/core/UIComponent",
 "sap/m/MessageBox",
 "sap/m/MessageToast"
], function (Controller, UIComponent, MessageBox, MessageToast) {

 return Controller.extend("project1.controller.Login", {

  onLogin: function () {

   var username = this.byId("username").getValue();
   var password = this.byId("password").getValue();

   var users = this.getOwnerComponent().getModel("users").getProperty("/users");

   var foundUser = users.find(function (u) {
    return u.username === username && u.password === password;
   });

   if (foundUser) {
    sessionStorage.setItem("role", foundUser.role);
    MessageToast.show("Login Successful");
    UIComponent.getRouterFor(this).navTo("Home");
   } else {
    MessageBox.error("Wrong Username or Password");
   }
  }

 });
});
