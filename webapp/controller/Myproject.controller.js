sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/Dialog",
    "sap/m/Image",
    "sap/m/Button"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, JSONModel, Filter, FilterOperator, Dialog, Image, Button) {
        "use strict";

        return Controller.extend("myproject.controller.Myproject", {
            onInit: function () {
                var oPlayerModel = new JSONModel();
                oPlayerModel.loadData("model/players.json");
                this.getView().setModel(oPlayerModel);
            },
            onTile1Press: function () {
                var oApp = this.getView().byId("myApp");
                oApp.to(this.byId("playersPage")); 
            },

            onNavBack: function () {
                var oApp = this.getView().byId("myApp");
                oApp.back();
            },

            onMenuSelect: function (oEvent) {
                var sItem = oEvent.getParameter("listItem").getTitle();
                var oSplit = this.byId("idSplit"); 

                switch (sItem) {
                    case "Browse Players":
                        oSplit.toDetail(this.byId("browsePlayersPage"));
                        break;
                    case "Records":
                        oSplit.toDetail(this.byId("recordsPage"));
                        break;
                    case "Browse Team":
                        oSplit.toDetail(this.byId("browseTeamPage"));
                        break;
                    default:
                        oSplit.toDetail(this.byId("emptyPage"));
                }
            },
            onSearchPlayers: function (oEvent) {
                var sQuery = oEvent.getParameter("newValue");
                var oList = this.byId("playersList");
                var oBinding = oList.getBinding("items");
                var oFilter = new sap.ui.model.Filter("name", sap.ui.model.FilterOperator.Contains, sQuery);
                oBinding.filter([oFilter]);
            },
            onImagePress: function (oEvent) {
                var sSrc = oEvent.getSource().getSrc(); // get clicked image source
                
                if (!this._oImageDialog) {
                    this._oImageDialog = new Dialog({
                        title: "Player Image",
                        contentWidth: "400px",
                        contentHeight: "400px",
                        resizable: true,
                        draggable: true,
                        content: [
                            new Image({
                                src: sSrc,
                                width: "100%",
                                height: "100%",
                                objectFit: "contain"
                            })
                        ],
                        endButton: new Button({
                            text: "Close",
                            press: function () {
                                this._oImageDialog.close();
                            }.bind(this)
                        })
                    });
                    this.getView().addDependent(this._oImageDialog);
                } else {
                    // update image if dialog already exists
                    this._oImageDialog.getContent()[0].setSrc(sSrc);
                }

                this._oImageDialog.open();
            },
            onPlayerPress: function (oEvent) {
                var oItem = oEvent.getSource();
                var oContext = oItem.getBindingContext();

                this.byId("playerDetailsPage").setBindingContext(oContext);
                this.byId("idSplit").toDetail(this.byId("playerDetailsPage"));

            },
            onBackToPlayers: function () {
                this.byId("idSplit").backDetail();
            }

        });
    });
