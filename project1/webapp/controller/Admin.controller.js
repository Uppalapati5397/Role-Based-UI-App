sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (Controller, UIComponent, MessageBox, MessageToast) {

    return Controller.extend("project1.controller.Admin", {

       

       
        onCreateUser: function () {

            var uname = this.byId("newUser").getValue();
            var pwd = this.byId("newPass").getValue();
            var role = this.byId("roleSelect").getSelectedKey();

            if (!uname || !pwd || !role) {
                MessageBox.error("Please fill all fields");
                return;
            }

            var model = this.getOwnerComponent().getModel("users");
            var users = model.getProperty("/users");

            var exists = users.some(function (u) {
                return u.username === uname;
            });

            if (exists) {
                MessageBox.error("User already exists");
                return;
            }

            users.push({
                username: uname,
                password: pwd,
                role: role
            });

            model.setProperty("/users", users);

            MessageToast.show("User Created Successfully");

            // Clear fields
            this.byId("newUser").setValue("");
            this.byId("newPass").setValue("");
            this.byId("roleSelect").setSelectedKey("");
        },

       
        onDeleteUser: function () {

            var uname = this.byId("deleteUser").getValue();

            if (!uname) {
                MessageBox.error("Enter username to delete");
                return;
            }

            var model = this.getOwnerComponent().getModel("users");
            var users = model.getProperty("/users");

            var index = users.findIndex(function (u) {
                return u.username === uname;
            });

            if (index === -1) {
                MessageBox.error("User not found");
                return;
            }

            users.splice(index, 1);

            model.setProperty("/users", users);

            MessageToast.show("User Deleted Successfully");

            this.byId("deleteUser").setValue("");
        }

    });
});
