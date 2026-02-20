class Dispatcher {
  constructor() {
    this.callbacks = [];
  }

  register(callback) {
    this.callbacks.push(callback);
  }

  dispatch(action) {
    for (const cb of this.callbacks) {
      cb(action);
    }
  }
}

// Singleton
const dispatcher = new Dispatcher();
export default dispatcher;
