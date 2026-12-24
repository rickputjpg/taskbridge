'use strict';
module.exports = {
  async status({homey}) {return homey.app.status();},
  async connect({homey}) {return homey.app.beginConnect();},
  async disconnect({homey}) {return homey.app.disconnect();},
  async sync({homey}) {return homey.app.poll();}
};
