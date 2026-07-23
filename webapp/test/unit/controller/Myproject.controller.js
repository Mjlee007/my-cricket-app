/*global QUnit*/

sap.ui.define([
	"myproject/controller/Myproject.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Myproject Controller");

	QUnit.test("I should test the Myproject controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
