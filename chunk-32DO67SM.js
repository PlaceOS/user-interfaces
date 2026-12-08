import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Controls,
  CustomBlending,
  DoubleSide,
  GLSL3,
  Group,
  LineBasicMaterial,
  LineSegments,
  LinearFilter,
  LinearMipmapLinearFilter,
  MOUSE,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  OneFactor,
  OneMinusSrcAlphaFactor,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Quaternion,
  Ray,
  Raycaster,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  ShapeUtils,
  Sphere,
  Spherical,
  TOUCH,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  WebGLRenderer,
  parseMap,
  ringArea
} from "./chunk-ZIBUBL5Q.js";
import {
  HIDDEN_ATTR,
  KIND_ATTR,
  LINEAR_KINDS,
  MAP_3D_KINDS,
  MAX_HEIGHT,
  effectiveAnnotation,
  isHidden,
  mapUnit
} from "./chunk-IRVSBOFO.js";
import {
  MAP_OVERLAY_CLASS
} from "./chunk-YRZDBVH7.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/three/examples/jsm/controls/OrbitControls.js
var _changeEvent = { type: "change" };
var _startEvent = { type: "start" };
var _endEvent = { type: "end" };
var _ray = new Ray();
var _plane = new Plane();
var _TILT_LIMIT = Math.cos(70 * MathUtils.DEG2RAD);
var _v = new Vector3();
var _twoPI = 2 * Math.PI;
var _STATE = {
  NONE: -1,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
  TOUCH_ROTATE: 3,
  TOUCH_PAN: 4,
  TOUCH_DOLLY_PAN: 5,
  TOUCH_DOLLY_ROTATE: 6
};
var _EPS = 1e-6;
var OrbitControls = class extends Controls {
  /**
   * Constructs a new controls instance.
   *
   * @param {Object3D} object - The object that is managed by the controls.
   * @param {?HTMLElement} domElement - The HTML element used for event listeners.
   */
  constructor(object, domElement = null) {
    super(object, domElement);
    this.state = _STATE.NONE;
    this.target = new Vector3();
    this.cursor = new Vector3();
    this.minDistance = 0;
    this.maxDistance = Infinity;
    this.minZoom = 0;
    this.maxZoom = Infinity;
    this.minTargetRadius = 0;
    this.maxTargetRadius = Infinity;
    this.minPolarAngle = 0;
    this.maxPolarAngle = Math.PI;
    this.minAzimuthAngle = -Infinity;
    this.maxAzimuthAngle = Infinity;
    this.enableDamping = false;
    this.dampingFactor = 0.05;
    this.enableZoom = true;
    this.zoomSpeed = 1;
    this.enableRotate = true;
    this.rotateSpeed = 1;
    this.keyRotateSpeed = 1;
    this.enablePan = true;
    this.panSpeed = 1;
    this.screenSpacePanning = true;
    this.keyPanSpeed = 7;
    this.zoomToCursor = false;
    this.autoRotate = false;
    this.autoRotateSpeed = 2;
    this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" };
    this.mouseButtons = { LEFT: MOUSE.ROTATE, MIDDLE: MOUSE.DOLLY, RIGHT: MOUSE.PAN };
    this.touches = { ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_PAN };
    this.target0 = this.target.clone();
    this.position0 = this.object.position.clone();
    this.zoom0 = this.object.zoom;
    this._cursorStyle = "auto";
    this._domElementKeyEvents = null;
    this._lastPosition = new Vector3();
    this._lastQuaternion = new Quaternion();
    this._lastTargetPosition = new Vector3();
    this._quat = new Quaternion().setFromUnitVectors(object.up, new Vector3(0, 1, 0));
    this._quatInverse = this._quat.clone().invert();
    this._spherical = new Spherical();
    this._sphericalDelta = new Spherical();
    this._scale = 1;
    this._panOffset = new Vector3();
    this._rotateStart = new Vector2();
    this._rotateEnd = new Vector2();
    this._rotateDelta = new Vector2();
    this._panStart = new Vector2();
    this._panEnd = new Vector2();
    this._panDelta = new Vector2();
    this._dollyStart = new Vector2();
    this._dollyEnd = new Vector2();
    this._dollyDelta = new Vector2();
    this._dollyDirection = new Vector3();
    this._mouse = new Vector2();
    this._performCursorZoom = false;
    this._pointers = [];
    this._pointerPositions = {};
    this._controlActive = false;
    this._onPointerMove = onPointerMove.bind(this);
    this._onPointerDown = onPointerDown.bind(this);
    this._onPointerUp = onPointerUp.bind(this);
    this._onContextMenu = onContextMenu.bind(this);
    this._onMouseWheel = onMouseWheel.bind(this);
    this._onKeyDown = onKeyDown.bind(this);
    this._onTouchStart = onTouchStart.bind(this);
    this._onTouchMove = onTouchMove.bind(this);
    this._onMouseDown = onMouseDown.bind(this);
    this._onMouseMove = onMouseMove.bind(this);
    this._interceptControlDown = interceptControlDown.bind(this);
    this._interceptControlUp = interceptControlUp.bind(this);
    if (this.domElement !== null) {
      this.connect(this.domElement);
    }
    this.update();
  }
  /**
   * Defines the visual representation of the cursor.
   *
   * @type {('auto'|'grab')}
   * @default 'auto'
   */
  set cursorStyle(type) {
    this._cursorStyle = type;
    if (type === "grab") {
      this.domElement.style.cursor = "grab";
    } else {
      this.domElement.style.cursor = "auto";
    }
  }
  get cursorStyle() {
    return this._cursorStyle;
  }
  connect(element) {
    super.connect(element);
    this.domElement.addEventListener("pointerdown", this._onPointerDown);
    this.domElement.addEventListener("pointercancel", this._onPointerUp);
    this.domElement.addEventListener("contextmenu", this._onContextMenu);
    this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: false });
    this.domElement.ownerDocument.addEventListener("keydown", this._interceptControlDown, { passive: true, capture: true });
    this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.state = _STATE.NONE;
    this.domElement.removeEventListener("pointerdown", this._onPointerDown);
    this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove);
    this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp);
    this.domElement.removeEventListener("pointercancel", this._onPointerUp);
    this.domElement.removeEventListener("wheel", this._onMouseWheel);
    this.domElement.removeEventListener("contextmenu", this._onContextMenu);
    this.stopListenToKeyEvents();
    this.domElement.ownerDocument.removeEventListener("keydown", this._interceptControlDown, { capture: true });
    this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { capture: true });
    this._controlActive = false;
    this._pointers.length = 0;
    this._pointerPositions = {};
    this.domElement.style.touchAction = "";
    this.domElement.style.cursor = "auto";
  }
  dispose() {
    this.disconnect();
  }
  /**
   * Get the current vertical rotation, in radians.
   *
   * @return {number} The current vertical rotation, in radians.
   */
  getPolarAngle() {
    return this._spherical.phi;
  }
  /**
   * Get the current horizontal rotation, in radians.
   *
   * @return {number} The current horizontal rotation, in radians.
   */
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  /**
   * Returns the distance from the camera to the target.
   *
   * @return {number} The distance from the camera to the target.
   */
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  /**
   * Adds key event listeners to the given DOM element.
   * `window` is a recommended argument for using this method.
   *
   * @param {HTMLElement} domElement - The DOM element
   */
  listenToKeyEvents(domElement) {
    domElement.addEventListener("keydown", this._onKeyDown);
    this._domElementKeyEvents = domElement;
  }
  /**
   * Removes the key event listener previously defined with `listenToKeyEvents()`.
   */
  stopListenToKeyEvents() {
    if (this._domElementKeyEvents !== null) {
      this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown);
      this._domElementKeyEvents = null;
    }
  }
  /**
   * Save the current state of the controls. This can later be recovered with `reset()`.
   */
  saveState() {
    this.target0.copy(this.target);
    this.position0.copy(this.object.position);
    this.zoom0 = this.object.zoom;
  }
  /**
   * Reset the controls to their state from either the last time the `saveState()`
   * was called, or the initial state.
   */
  reset() {
    this.target.copy(this.target0);
    this.object.position.copy(this.position0);
    this.object.zoom = this.zoom0;
    this.object.updateProjectionMatrix();
    this.dispatchEvent(_changeEvent);
    this.update();
    this.state = _STATE.NONE;
  }
  /**
   * Programmatically pan the camera.
   *
   * @param {number} deltaX - The horizontal pan amount in pixels.
   * @param {number} deltaY - The vertical pan amount in pixels.
   */
  pan(deltaX, deltaY) {
    this._pan(deltaX, deltaY);
    this.update();
  }
  /**
   * Programmatically dolly in (zoom in for perspective camera).
   *
   * @param {number} dollyScale - The dolly scale factor.
   */
  dollyIn(dollyScale) {
    this._dollyIn(dollyScale);
    this.update();
  }
  /**
   * Programmatically dolly out (zoom out for perspective camera).
   *
   * @param {number} dollyScale - The dolly scale factor.
   */
  dollyOut(dollyScale) {
    this._dollyOut(dollyScale);
    this.update();
  }
  /**
   * Programmatically rotate the camera left (around the vertical axis).
   *
   * @param {number} angle - The rotation angle in radians.
   */
  rotateLeft(angle) {
    this._rotateLeft(angle);
    this.update();
  }
  /**
   * Programmatically rotate the camera up (around the horizontal axis).
   *
   * @param {number} angle - The rotation angle in radians.
   */
  rotateUp(angle) {
    this._rotateUp(angle);
    this.update();
  }
  update(deltaTime = null) {
    const position = this.object.position;
    _v.copy(position).sub(this.target);
    _v.applyQuaternion(this._quat);
    this._spherical.setFromVector3(_v);
    if (this.autoRotate && this.state === _STATE.NONE) {
      this._rotateLeft(this._getAutoRotationAngle(deltaTime));
    }
    if (this.enableDamping) {
      this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor;
      this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor;
    } else {
      this._spherical.theta += this._sphericalDelta.theta;
      this._spherical.phi += this._sphericalDelta.phi;
    }
    let min = this.minAzimuthAngle;
    let max = this.maxAzimuthAngle;
    if (isFinite(min) && isFinite(max)) {
      if (min < -Math.PI) min += _twoPI;
      else if (min > Math.PI) min -= _twoPI;
      if (max < -Math.PI) max += _twoPI;
      else if (max > Math.PI) max -= _twoPI;
      if (min <= max) {
        this._spherical.theta = Math.max(min, Math.min(max, this._spherical.theta));
      } else {
        this._spherical.theta = this._spherical.theta > (min + max) / 2 ? Math.max(min, this._spherical.theta) : Math.min(max, this._spherical.theta);
      }
    }
    this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi));
    this._spherical.makeSafe();
    if (this.enableDamping === true) {
      this.target.addScaledVector(this._panOffset, this.dampingFactor);
    } else {
      this.target.add(this._panOffset);
    }
    this.target.sub(this.cursor);
    this.target.clampLength(this.minTargetRadius, this.maxTargetRadius);
    this.target.add(this.cursor);
    let zoomChanged = false;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) {
      this._spherical.radius = this._clampDistance(this._spherical.radius);
    } else {
      const prevRadius = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale);
      zoomChanged = prevRadius != this._spherical.radius;
    }
    _v.setFromSpherical(this._spherical);
    _v.applyQuaternion(this._quatInverse);
    position.copy(this.target).add(_v);
    this.object.lookAt(this.target);
    if (this.enableDamping === true) {
      this._sphericalDelta.theta *= 1 - this.dampingFactor;
      this._sphericalDelta.phi *= 1 - this.dampingFactor;
      this._panOffset.multiplyScalar(1 - this.dampingFactor);
    } else {
      this._sphericalDelta.set(0, 0, 0);
      this._panOffset.set(0, 0, 0);
    }
    if (this.zoomToCursor && this._performCursorZoom) {
      let newRadius = null;
      if (this.object.isPerspectiveCamera) {
        const prevRadius = _v.length();
        newRadius = this._clampDistance(prevRadius * this._scale);
        const radiusDelta = prevRadius - newRadius;
        this.object.position.addScaledVector(this._dollyDirection, radiusDelta);
        this.object.updateMatrixWorld();
        zoomChanged = !!radiusDelta;
      } else if (this.object.isOrthographicCamera) {
        const mouseBefore = new Vector3(this._mouse.x, this._mouse.y, 0);
        mouseBefore.unproject(this.object);
        const prevZoom = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale));
        this.object.updateProjectionMatrix();
        zoomChanged = prevZoom !== this.object.zoom;
        const mouseAfter = new Vector3(this._mouse.x, this._mouse.y, 0);
        mouseAfter.unproject(this.object);
        this.object.position.sub(mouseAfter).add(mouseBefore);
        this.object.updateMatrixWorld();
        newRadius = _v.length();
      } else {
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.");
        this.zoomToCursor = false;
      }
      if (newRadius !== null) {
        if (this.screenSpacePanning) {
          this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(newRadius).add(this.object.position);
        } else {
          _ray.origin.copy(this.object.position);
          _ray.direction.set(0, 0, -1).transformDirection(this.object.matrix);
          if (Math.abs(this.object.up.dot(_ray.direction)) < _TILT_LIMIT) {
            this.object.lookAt(this.target);
          } else {
            _plane.setFromNormalAndCoplanarPoint(this.object.up, this.target);
            _ray.intersectPlane(_plane, this.target);
          }
        }
      }
    } else if (this.object.isOrthographicCamera) {
      const prevZoom = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale));
      if (prevZoom !== this.object.zoom) {
        this.object.updateProjectionMatrix();
        zoomChanged = true;
      }
    }
    this._scale = 1;
    this._performCursorZoom = false;
    if (zoomChanged || this._lastPosition.distanceToSquared(this.object.position) > _EPS || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > _EPS || this._lastTargetPosition.distanceToSquared(this.target) > _EPS) {
      this.dispatchEvent(_changeEvent);
      this._lastPosition.copy(this.object.position);
      this._lastQuaternion.copy(this.object.quaternion);
      this._lastTargetPosition.copy(this.target);
      return true;
    }
    return false;
  }
  _getAutoRotationAngle(deltaTime) {
    if (deltaTime !== null) {
      return _twoPI / 60 * this.autoRotateSpeed * deltaTime;
    } else {
      return _twoPI / 60 / 60 * this.autoRotateSpeed;
    }
  }
  _getZoomScale(delta) {
    const normalizedDelta = Math.abs(delta * 0.01);
    return Math.pow(0.95, this.zoomSpeed * normalizedDelta);
  }
  _rotateLeft(angle) {
    this._sphericalDelta.theta -= angle;
  }
  _rotateUp(angle) {
    this._sphericalDelta.phi -= angle;
  }
  _panLeft(distance, objectMatrix) {
    _v.setFromMatrixColumn(objectMatrix, 0);
    _v.multiplyScalar(-distance);
    this._panOffset.add(_v);
  }
  _panUp(distance, objectMatrix) {
    if (this.screenSpacePanning === true) {
      _v.setFromMatrixColumn(objectMatrix, 1);
    } else {
      _v.setFromMatrixColumn(objectMatrix, 0);
      _v.crossVectors(this.object.up, _v);
    }
    _v.multiplyScalar(distance);
    this._panOffset.add(_v);
  }
  // deltaX and deltaY are in pixels; right and down are positive
  _pan(deltaX, deltaY) {
    const element = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const position = this.object.position;
      _v.copy(position).sub(this.target);
      let targetDistance = _v.length();
      targetDistance *= Math.tan(this.object.fov / 2 * Math.PI / 180);
      this._panLeft(2 * deltaX * targetDistance / element.clientHeight, this.object.matrix);
      this._panUp(2 * deltaY * targetDistance / element.clientHeight, this.object.matrix);
    } else if (this.object.isOrthographicCamera) {
      this._panLeft(deltaX * (this.object.right - this.object.left) / this.object.zoom / element.clientWidth, this.object.matrix);
      this._panUp(deltaY * (this.object.top - this.object.bottom) / this.object.zoom / element.clientHeight, this.object.matrix);
    } else {
      console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.");
      this.enablePan = false;
    }
  }
  _dollyOut(dollyScale) {
    if (this.object.isPerspectiveCamera || this.object.isOrthographicCamera) {
      this._scale /= dollyScale;
    } else {
      console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.");
      this.enableZoom = false;
    }
  }
  _dollyIn(dollyScale) {
    if (this.object.isPerspectiveCamera || this.object.isOrthographicCamera) {
      this._scale *= dollyScale;
    } else {
      console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.");
      this.enableZoom = false;
    }
  }
  _updateZoomParameters(x, y) {
    if (!this.zoomToCursor) {
      return;
    }
    this._performCursorZoom = true;
    const rect = this.domElement.getBoundingClientRect();
    const dx = x - rect.left;
    const dy = y - rect.top;
    const w = rect.width;
    const h = rect.height;
    this._mouse.x = dx / w * 2 - 1;
    this._mouse.y = -(dy / h) * 2 + 1;
    this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(dist) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, dist));
  }
  //
  // event callbacks - update the object state
  //
  _handleMouseDownRotate(event) {
    this._rotateStart.set(event.clientX, event.clientY);
  }
  _handleMouseDownDolly(event) {
    this._updateZoomParameters(event.clientX, event.clientY);
    this._dollyStart.set(event.clientX, event.clientY);
  }
  _handleMouseDownPan(event) {
    this._panStart.set(event.clientX, event.clientY);
  }
  _handleMouseMoveRotate(event) {
    this._rotateEnd.set(event.clientX, event.clientY);
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const element = this.domElement;
    this._rotateLeft(_twoPI * this._rotateDelta.x / element.clientHeight);
    this._rotateUp(_twoPI * this._rotateDelta.y / element.clientHeight);
    this._rotateStart.copy(this._rotateEnd);
    this.update();
  }
  _handleMouseMoveDolly(event) {
    this._dollyEnd.set(event.clientX, event.clientY);
    this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart);
    if (this._dollyDelta.y > 0) {
      this._dollyOut(this._getZoomScale(this._dollyDelta.y));
    } else if (this._dollyDelta.y < 0) {
      this._dollyIn(this._getZoomScale(this._dollyDelta.y));
    }
    this._dollyStart.copy(this._dollyEnd);
    if (this.zoomToCursor) {
      this._performCursorZoom = true;
      this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
    }
    this.update();
  }
  _handleMouseMovePan(event) {
    this._panEnd.set(event.clientX, event.clientY);
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed);
    this._pan(this._panDelta.x, this._panDelta.y);
    this._panStart.copy(this._panEnd);
    this.update();
  }
  _handleMouseWheel(event) {
    this._updateZoomParameters(event.clientX, event.clientY);
    if (event.deltaY < 0) {
      this._dollyIn(this._getZoomScale(event.deltaY));
    } else if (event.deltaY > 0) {
      this._dollyOut(this._getZoomScale(event.deltaY));
    }
    this.update();
  }
  _handleKeyDown(event) {
    let needsUpdate = false;
    switch (event.code) {
      case this.keys.UP:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enableRotate) {
            this._rotateUp(_twoPI * this.keyRotateSpeed / this.domElement.clientHeight);
          }
        } else {
          if (this.enablePan) {
            this._pan(0, this.keyPanSpeed);
          }
        }
        needsUpdate = true;
        break;
      case this.keys.BOTTOM:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enableRotate) {
            this._rotateUp(-_twoPI * this.keyRotateSpeed / this.domElement.clientHeight);
          }
        } else {
          if (this.enablePan) {
            this._pan(0, -this.keyPanSpeed);
          }
        }
        needsUpdate = true;
        break;
      case this.keys.LEFT:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enableRotate) {
            this._rotateLeft(_twoPI * this.keyRotateSpeed / this.domElement.clientHeight);
          }
        } else {
          if (this.enablePan) {
            this._pan(this.keyPanSpeed, 0);
          }
        }
        needsUpdate = true;
        break;
      case this.keys.RIGHT:
        if (event.ctrlKey || event.metaKey || event.shiftKey) {
          if (this.enableRotate) {
            this._rotateLeft(-_twoPI * this.keyRotateSpeed / this.domElement.clientHeight);
          }
        } else {
          if (this.enablePan) {
            this._pan(-this.keyPanSpeed, 0);
          }
        }
        needsUpdate = true;
        break;
    }
    if (needsUpdate) {
      event.preventDefault();
      this.update();
    }
  }
  _handleTouchStartRotate(event) {
    if (this._pointers.length === 1) {
      this._rotateStart.set(event.pageX, event.pageY);
    } else {
      const position = this._getSecondPointerPosition(event);
      const x = 0.5 * (event.pageX + position.x);
      const y = 0.5 * (event.pageY + position.y);
      this._rotateStart.set(x, y);
    }
  }
  _handleTouchStartPan(event) {
    if (this._pointers.length === 1) {
      this._panStart.set(event.pageX, event.pageY);
    } else {
      const position = this._getSecondPointerPosition(event);
      const x = 0.5 * (event.pageX + position.x);
      const y = 0.5 * (event.pageY + position.y);
      this._panStart.set(x, y);
    }
  }
  _handleTouchStartDolly(event) {
    const position = this._getSecondPointerPosition(event);
    const dx = event.pageX - position.x;
    const dy = event.pageY - position.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    this._dollyStart.set(0, distance);
  }
  _handleTouchStartDollyPan(event) {
    if (this.enableZoom) this._handleTouchStartDolly(event);
    if (this.enablePan) this._handleTouchStartPan(event);
  }
  _handleTouchStartDollyRotate(event) {
    if (this.enableZoom) this._handleTouchStartDolly(event);
    if (this.enableRotate) this._handleTouchStartRotate(event);
  }
  _handleTouchMoveRotate(event) {
    if (this._pointers.length == 1) {
      this._rotateEnd.set(event.pageX, event.pageY);
    } else {
      const position = this._getSecondPointerPosition(event);
      const x = 0.5 * (event.pageX + position.x);
      const y = 0.5 * (event.pageY + position.y);
      this._rotateEnd.set(x, y);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const element = this.domElement;
    this._rotateLeft(_twoPI * this._rotateDelta.x / element.clientHeight);
    this._rotateUp(_twoPI * this._rotateDelta.y / element.clientHeight);
    this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(event) {
    if (this._pointers.length === 1) {
      this._panEnd.set(event.pageX, event.pageY);
    } else {
      const position = this._getSecondPointerPosition(event);
      const x = 0.5 * (event.pageX + position.x);
      const y = 0.5 * (event.pageY + position.y);
      this._panEnd.set(x, y);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed);
    this._pan(this._panDelta.x, this._panDelta.y);
    this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(event) {
    const position = this._getSecondPointerPosition(event);
    const dx = event.pageX - position.x;
    const dy = event.pageY - position.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    this._dollyEnd.set(0, distance);
    this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed));
    this._dollyOut(this._dollyDelta.y);
    this._dollyStart.copy(this._dollyEnd);
    const centerX = (event.pageX + position.x) * 0.5;
    const centerY = (event.pageY + position.y) * 0.5;
    this._updateZoomParameters(centerX, centerY);
  }
  _handleTouchMoveDollyPan(event) {
    if (this.enableZoom) this._handleTouchMoveDolly(event);
    if (this.enablePan) this._handleTouchMovePan(event);
  }
  _handleTouchMoveDollyRotate(event) {
    if (this.enableZoom) this._handleTouchMoveDolly(event);
    if (this.enableRotate) this._handleTouchMoveRotate(event);
  }
  // pointers
  _addPointer(event) {
    this._pointers.push(event.pointerId);
  }
  _removePointer(event) {
    delete this._pointerPositions[event.pointerId];
    for (let i = 0; i < this._pointers.length; i++) {
      if (this._pointers[i] == event.pointerId) {
        this._pointers.splice(i, 1);
        return;
      }
    }
  }
  _isTrackingPointer(event) {
    for (let i = 0; i < this._pointers.length; i++) {
      if (this._pointers[i] == event.pointerId) return true;
    }
    return false;
  }
  _trackPointer(event) {
    let position = this._pointerPositions[event.pointerId];
    if (position === void 0) {
      position = new Vector2();
      this._pointerPositions[event.pointerId] = position;
    }
    position.set(event.pageX, event.pageY);
  }
  _getSecondPointerPosition(event) {
    const pointerId = event.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[pointerId];
  }
  //
  _customWheelEvent(event) {
    const mode = event.deltaMode;
    const newEvent = {
      clientX: event.clientX,
      clientY: event.clientY,
      deltaY: event.deltaY
    };
    switch (mode) {
      case 1:
        newEvent.deltaY *= 16;
        break;
      case 2:
        newEvent.deltaY *= 100;
        break;
    }
    if (event.ctrlKey && !this._controlActive) {
      newEvent.deltaY *= 10;
    }
    return newEvent;
  }
};
function onPointerDown(event) {
  if (this.enabled === false) return;
  if (this._pointers.length === 0) {
    this.domElement.setPointerCapture(event.pointerId);
    this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove);
    this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp);
  }
  if (this._isTrackingPointer(event)) return;
  this._addPointer(event);
  if (event.pointerType === "touch") {
    this._onTouchStart(event);
  } else {
    this._onMouseDown(event);
  }
  if (this._cursorStyle === "grab") {
    this.domElement.style.cursor = "grabbing";
  }
}
function onPointerMove(event) {
  if (this.enabled === false) return;
  if (event.pointerType === "touch") {
    this._onTouchMove(event);
  } else {
    this._onMouseMove(event);
  }
}
function onPointerUp(event) {
  this._removePointer(event);
  switch (this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(event.pointerId);
      this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove);
      this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp);
      this.dispatchEvent(_endEvent);
      this.state = _STATE.NONE;
      if (this._cursorStyle === "grab") {
        this.domElement.style.cursor = "grab";
      }
      break;
    case 1:
      const pointerId = this._pointers[0];
      const position = this._pointerPositions[pointerId];
      this._onTouchStart({ pointerId, pageX: position.x, pageY: position.y });
      break;
  }
}
function onMouseDown(event) {
  let mouseAction;
  switch (event.button) {
    case 0:
      mouseAction = this.mouseButtons.LEFT;
      break;
    case 1:
      mouseAction = this.mouseButtons.MIDDLE;
      break;
    case 2:
      mouseAction = this.mouseButtons.RIGHT;
      break;
    default:
      mouseAction = -1;
  }
  switch (mouseAction) {
    case MOUSE.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseDownDolly(event);
      this.state = _STATE.DOLLY;
      break;
    case MOUSE.ROTATE:
      if (event.ctrlKey || event.metaKey || event.shiftKey) {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(event);
        this.state = _STATE.PAN;
      } else {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(event);
        this.state = _STATE.ROTATE;
      }
      break;
    case MOUSE.PAN:
      if (event.ctrlKey || event.metaKey || event.shiftKey) {
        if (this.enableRotate === false) return;
        this._handleMouseDownRotate(event);
        this.state = _STATE.ROTATE;
      } else {
        if (this.enablePan === false) return;
        this._handleMouseDownPan(event);
        this.state = _STATE.PAN;
      }
      break;
    default:
      this.state = _STATE.NONE;
  }
  if (this.state !== _STATE.NONE) {
    this.dispatchEvent(_startEvent);
  }
}
function onMouseMove(event) {
  switch (this.state) {
    case _STATE.ROTATE:
      if (this.enableRotate === false) return;
      this._handleMouseMoveRotate(event);
      break;
    case _STATE.DOLLY:
      if (this.enableZoom === false) return;
      this._handleMouseMoveDolly(event);
      break;
    case _STATE.PAN:
      if (this.enablePan === false) return;
      this._handleMouseMovePan(event);
      break;
  }
}
function onMouseWheel(event) {
  if (this.enabled === false || this.enableZoom === false || this.state !== _STATE.NONE) return;
  event.preventDefault();
  this.dispatchEvent(_startEvent);
  this._handleMouseWheel(this._customWheelEvent(event));
  this.dispatchEvent(_endEvent);
}
function onKeyDown(event) {
  if (this.enabled === false) return;
  this._handleKeyDown(event);
}
function onTouchStart(event) {
  this._trackPointer(event);
  switch (this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case TOUCH.ROTATE:
          if (this.enableRotate === false) {
            this.state = _STATE.NONE;
            break;
          }
          this._handleTouchStartRotate(event);
          this.state = _STATE.TOUCH_ROTATE;
          break;
        case TOUCH.PAN:
          if (this.enablePan === false) {
            this.state = _STATE.NONE;
            break;
          }
          this._handleTouchStartPan(event);
          this.state = _STATE.TOUCH_PAN;
          break;
        default:
          this.state = _STATE.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case TOUCH.DOLLY_PAN:
          if (this.enableZoom === false && this.enablePan === false) return;
          this._handleTouchStartDollyPan(event);
          this.state = _STATE.TOUCH_DOLLY_PAN;
          break;
        case TOUCH.DOLLY_ROTATE:
          if (this.enableZoom === false && this.enableRotate === false) return;
          this._handleTouchStartDollyRotate(event);
          this.state = _STATE.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = _STATE.NONE;
      }
      break;
    default:
      this.state = _STATE.NONE;
  }
  if (this.state !== _STATE.NONE) {
    this.dispatchEvent(_startEvent);
  }
}
function onTouchMove(event) {
  this._trackPointer(event);
  switch (this.state) {
    case _STATE.TOUCH_ROTATE:
      if (this.enableRotate === false) return;
      this._handleTouchMoveRotate(event);
      this.update();
      break;
    case _STATE.TOUCH_PAN:
      if (this.enablePan === false) return;
      this._handleTouchMovePan(event);
      this.update();
      break;
    case _STATE.TOUCH_DOLLY_PAN:
      if (this.enableZoom === false && this.enablePan === false) return;
      this._handleTouchMoveDollyPan(event);
      this.update();
      break;
    case _STATE.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === false && this.enableRotate === false) return;
      this._handleTouchMoveDollyRotate(event);
      this.update();
      break;
    default:
      this.state = _STATE.NONE;
  }
}
function onContextMenu(event) {
  if (this.enabled === false) return;
  event.preventDefault();
}
function interceptControlDown(event) {
  if (event.key === "Control") {
    this._controlActive = true;
    this.domElement.ownerDocument.addEventListener("keyup", this._interceptControlUp, { passive: true, capture: true });
  }
}
function interceptControlUp(event) {
  if (event.key === "Control") {
    this._controlActive = false;
    this.domElement.ownerDocument.removeEventListener("keyup", this._interceptControlUp, { passive: true, capture: true });
  }
}

// libs/map-3d/src/lib/mesh.ts
var KIND_TONE = {
  wall: 0.55,
  partition: 0.55,
  seat: 0.5,
  furniture: 0.2
};
var MIN_LINE_WIDTH = 0.06;
var TOP_SHADE = 1;
var SIDE_SHADE = 0.74;
var SIDE_SHADE_RANGE = 0.14;
var FLOOR_SHADE = 0.84;
var LIGHT = [0.53, 0.85];
function footprintsOf(map, unit) {
  const footprints = [];
  if (!(unit > 0))
    return footprints;
  const { x, y } = map.view_box;
  const scale = (point) => [
    (point[0] - x) / unit,
    (point[1] - y) / unit
  ];
  for (const shape of map.shapes) {
    const annotation = effectiveAnnotation(shape.element);
    if (!annotation || !(annotation.height > 0))
      continue;
    if (isHidden(shape.element))
      continue;
    const footprint = {
      element: shape.element,
      shape: shape.index,
      kind: annotation.kind,
      base: annotation.base,
      top: annotation.base + annotation.height,
      polygons: [],
      lines: []
    };
    if (isSolid(shape, annotation.kind)) {
      footprint.polygons = shape.polygons.map((polygon) => ({
        outer: polygon.outer.map(scale),
        holes: polygon.holes.map((hole) => hole.map(scale))
      }));
    } else if (shape.has_stroke && LINEAR_KINDS.has(annotation.kind)) {
      footprint.lines = shape.subpaths.map((sub) => ({
        points: sub.points.map(scale),
        closed: sub.closed,
        width: Math.max(MIN_LINE_WIDTH, shape.stroke_width / unit)
      }));
    }
    if (footprint.polygons.length || footprint.lines.length) {
      footprints.push(footprint);
    }
  }
  return footprints;
}
function isSolid(shape, kind) {
  if (!shape.polygons.length)
    return false;
  if (shape.has_fill)
    return true;
  return !LINEAR_KINDS.has(kind) && shape.subpaths.every((_) => _.closed);
}
var MeshBuilder = class {
  constructor(_options) {
    this._options = _options;
    this.ranges = [];
    this.vertex_count = 0;
    this.index_count = 0;
    this._positions = new Float32Array(3 * 1024);
    this._uvs = new Float32Array(2 * 1024);
    this._colors = new Float32Array(3 * 1024);
    this._indices = new Uint32Array(3 * 1024);
    this.tone = null;
  }
  /** Add a vertex. `x` and `z` are metres on the map, `u` and `v` where its colour is read. */
  vertex(x, y, z, shade, u = x, v = z) {
    const index = this.vertex_count;
    if (index * 3 + 3 > this._positions.length) {
      this._positions = grown(this._positions);
      this._uvs = grown(this._uvs);
      this._colors = grown(this._colors);
    }
    this._positions[index * 3] = x;
    this._positions[index * 3 + 1] = y;
    this._positions[index * 3 + 2] = z;
    this._uvs[index * 2] = u / this._options.width;
    this._uvs[index * 2 + 1] = 1 - v / this._options.depth;
    this._colors[index * 3] = shade;
    this._colors[index * 3 + 1] = this.tone ?? shade;
    this._colors[index * 3 + 2] = shade;
    this.vertex_count++;
    return index;
  }
  /** Add a triangle of the vertices at three indices */
  triangle(a, b, c) {
    if (this.index_count + 3 > this._indices.length) {
      this._indices = grown(this._indices);
    }
    this._indices[this.index_count++] = a;
    this._indices[this.index_count++] = b;
    this._indices[this.index_count++] = c;
  }
  /**
   * Add a flat triangle wound to face up, as only the side of a face
   * towards the camera is drawn and a top is seen from above.
   */
  topTriangle(a, b, c) {
    const p = this._positions;
    const [ax, az] = [p[a * 3], p[a * 3 + 2]];
    const up = (p[b * 3 + 2] - az) * (p[c * 3] - ax) - (p[b * 3] - ax) * (p[c * 3 + 2] - az);
    if (up < 0)
      this.triangle(a, c, b);
    else
      this.triangle(a, b, c);
  }
  /** A vertical face from a to b, lit by the direction it faces, `normal`. */
  side(a, b, normal, base, top, colour_a, colour_b) {
    const facing = -(normal[0] * LIGHT[0] + normal[1] * LIGHT[1]);
    const shade = SIDE_SHADE + SIDE_SHADE_RANGE * facing;
    const low = base > 0 ? shade : shade * FLOOR_SHADE;
    const v0 = this.vertex(a[0], base, a[1], low, colour_a[0], colour_a[1]);
    const v1 = this.vertex(b[0], base, b[1], low, colour_b[0], colour_b[1]);
    const v2 = this.vertex(b[0], top, b[1], shade, colour_b[0], colour_b[1]);
    const v3 = this.vertex(a[0], top, a[1], shade, colour_a[0], colour_a[1]);
    const outward = (a[1] - b[1]) * normal[0] + (b[0] - a[0]) * normal[1];
    if (outward < 0) {
      this.triangle(v0, v2, v1);
      this.triangle(v0, v3, v2);
    } else {
      this.triangle(v0, v1, v2);
      this.triangle(v0, v2, v3);
    }
  }
  build() {
    const vertices = this.vertex_count;
    return {
      positions: this._positions.slice(0, vertices * 3),
      uvs: this._uvs.slice(0, vertices * 2),
      colors: this._colors.slice(0, vertices * 3),
      indices: this._indices.slice(0, this.index_count),
      ranges: this.ranges
    };
  }
};
function grown(array) {
  const next = new array.constructor(array.length * 2);
  next.set(array);
  return next;
}
function addPolygon(builder, polygon, base, top, texel) {
  const { outer, holes } = polygon;
  if (outer.length < 3)
    return;
  const first = builder.vertex_count;
  for (const ring of [outer, ...holes]) {
    for (const [x, z] of ring)
      builder.vertex(x, top, z, TOP_SHADE);
  }
  const faces = ShapeUtils.triangulateShape(outer.map(([x, z]) => new Vector2(x, z)), holes.map((hole) => hole.map(([x, z]) => new Vector2(x, z))));
  for (const [a, b, c] of faces) {
    builder.topTriangle(first + a, first + b, first + c);
  }
  [outer, ...holes].forEach((ring, ring_index) => {
    const direction = Math.sign(ringArea(ring) || 1) * (ring_index === 0 ? 1 : -1);
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % ring.length];
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (!length)
        continue;
      const normal = [
        direction * (b[1] - a[1]) / length,
        -direction * (b[0] - a[0]) / length
      ];
      const inset = (point) => [
        point[0] - normal[0] * texel,
        point[1] - normal[1] * texel
      ];
      builder.side(a, b, normal, base, top, inset(a), inset(b));
    }
  });
}
function addLine(builder, line, base, top) {
  const half = line.width / 2;
  const count = line.points.length;
  const segments = line.closed ? count : count - 1;
  for (let i = 0; i < segments; i++) {
    const a = line.points[i];
    const b = line.points[(i + 1) % count];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (!length)
      continue;
    const along = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
    const across = [-along[1], along[0]];
    const start = [a[0] - along[0] * half, a[1] - along[1] * half];
    const end = [b[0] + along[0] * half, b[1] + along[1] * half];
    const corner = (point, side) => [
      point[0] + across[0] * half * side,
      point[1] + across[1] * half * side
    ];
    const corners = [
      corner(start, 1),
      corner(end, 1),
      corner(end, -1),
      corner(start, -1)
    ];
    const first = builder.vertex_count;
    for (const [x, z] of corners)
      builder.vertex(x, top, z, TOP_SHADE);
    builder.topTriangle(first, first + 1, first + 2);
    builder.topTriangle(first, first + 2, first + 3);
    builder.side(corners[0], corners[1], across, base, top, a, b);
    builder.side(corners[2], corners[3], [-across[0], -across[1]], base, top, b, a);
    builder.side(corners[1], corners[2], along, base, top, b, b);
    builder.side(corners[3], corners[0], [-along[0], -along[1]], base, top, a, a);
  }
}
var SIMPLIFIED_KINDS = /* @__PURE__ */ new Set([
  "desk",
  "seat",
  "furniture"
]);
var MAX_CHECKED_POINTS = 512;
var NEAR = 1e-9;
function distanceToSegment(point, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1, ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) / length)) : 0;
  return Math.hypot(point[0] - (a[0] + dx * t), point[1] - (a[1] + dy * t));
}
function simplifyClosedRing(ring, tolerance) {
  const count = ring.length;
  if (count <= 3)
    return [...ring];
  let far = 0;
  let far_distance = -1;
  for (let i = 1; i < count; i++) {
    const distance = Math.hypot(ring[i][0] - ring[0][0], ring[i][1] - ring[0][1]);
    if (distance > far_distance)
      [far, far_distance] = [i, distance];
  }
  const keep = new Array(count).fill(false);
  keep[0] = keep[far] = true;
  const runs = [
    [0, far],
    [far, count]
  ];
  while (runs.length) {
    const [first, last] = runs.pop();
    const a = ring[first % count];
    const b = ring[last % count];
    let worst = -1;
    let worst_distance = tolerance;
    for (let i = first + 1; i < last; i++) {
      const distance = distanceToSegment(ring[i], a, b);
      if (distance > worst_distance)
        [worst, worst_distance] = [i, distance];
    }
    if (worst < 0)
      continue;
    keep[worst] = true;
    runs.push([first, worst], [worst, last]);
  }
  return ring.filter((_, i) => keep[i]);
}
function segmentsMeet(a, b, c, d) {
  if (Math.min(a[0], b[0]) - NEAR > Math.max(c[0], d[0]) || Math.min(c[0], d[0]) - NEAR > Math.max(a[0], b[0]) || Math.min(a[1], b[1]) - NEAR > Math.max(c[1], d[1]) || Math.min(c[1], d[1]) - NEAR > Math.max(a[1], b[1])) {
    return false;
  }
  const side = (p, q, r) => {
    const cross = (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    const scale = Math.hypot(q[0] - p[0], q[1] - p[1]) * Math.hypot(r[0] - p[0], r[1] - p[1]);
    return Math.abs(cross) <= scale * 1e-9 ? 0 : Math.sign(cross);
  };
  const d1 = side(c, d, a);
  const d2 = side(c, d, b);
  const d3 = side(a, b, c);
  const d4 = side(a, b, d);
  if (!d1 || !d2 || !d3 || !d4)
    return true;
  return d1 !== d2 && d3 !== d4;
}
function ringsSimple(rings) {
  const edges = [];
  rings.forEach((ring, r) => {
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i];
      const b = ring[(i + 1) % ring.length];
      edges.push({
        a,
        b,
        ring: r,
        index: i,
        box: [
          Math.min(a[0], b[0]) - NEAR,
          Math.min(a[1], b[1]) - NEAR,
          Math.max(a[0], b[0]) + NEAR,
          Math.max(a[1], b[1]) + NEAR
        ]
      });
    }
  });
  for (let i = 0; i < edges.length; i++) {
    const first = edges[i];
    const length = rings[first.ring].length;
    for (let j = i + 1; j < edges.length; j++) {
      const second = edges[j];
      if (first.box[0] > second.box[2] || second.box[0] > first.box[2] || first.box[1] > second.box[3] || second.box[1] > first.box[3]) {
        continue;
      }
      if (first.ring === second.ring) {
        const gap = Math.abs(first.index - second.index);
        if (gap === 1 || gap === length - 1) {
          const [shared, own_first, own_second] = first.b === second.a ? [first.b, first.a, second.b] : [first.a, first.b, second.a];
          if (onSegment(own_first, shared, own_second) || onSegment(own_second, shared, own_first)) {
            return false;
          }
          continue;
        }
      }
      if (segmentsMeet(first.a, first.b, second.a, second.b)) {
        return false;
      }
    }
  }
  return true;
}
function onSegment(p, a, b) {
  return distanceToSegment(p, a, b) <= NEAR;
}
function pointInRing(point, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > point[1] !== yj > point[1] && point[0] < (xj - xi) * (point[1] - yi) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}
function simplifyFootprint(polygons, tolerance) {
  if (!(tolerance > 0) || !polygons.length)
    return polygons;
  const rings = polygons.flatMap((polygon) => [
    polygon.outer,
    ...polygon.holes
  ]);
  const simplified = rings.map((ring) => simplifyClosedRing(ring, tolerance));
  const before = rings.reduce((sum, ring) => sum + ring.length, 0);
  const after = simplified.reduce((sum, ring) => sum + ring.length, 0);
  if (after === before || after > MAX_CHECKED_POINTS)
    return polygons;
  for (let i = 0; i < rings.length; i++) {
    const area = ringArea(simplified[i]);
    if (simplified[i].length < 3 || !area)
      return polygons;
    if (Math.sign(area) !== Math.sign(ringArea(rings[i])))
      return polygons;
  }
  if (!ringsSimple(simplified))
    return polygons;
  for (let i = 0; i < rings.length; i++) {
    for (let j = 0; j < rings.length; j++) {
      if (i === j)
        continue;
      if (pointInRing(simplified[i][0], simplified[j]) !== pointInRing(simplified[i][0], rings[j])) {
        return polygons;
      }
    }
  }
  let next = 0;
  return polygons.map((polygon) => ({
    outer: simplified[next++],
    holes: polygon.holes.map(() => simplified[next++])
  }));
}
function buildMesh(footprints, options) {
  const solid = new MeshBuilder(options);
  const glass = new MeshBuilder(options);
  const simplified = /* @__PURE__ */ new Map();
  footprints.forEach((footprint, index) => {
    const builder = footprint.kind === "glass" ? glass : solid;
    if (builder === solid)
      solid.tone = KIND_TONE[footprint.kind] ?? 0;
    const vertex_start = builder.vertex_count;
    const index_start = builder.index_count;
    let polygons = footprint.polygons;
    if (SIMPLIFIED_KINDS.has(footprint.kind)) {
      polygons = simplifyFootprint(polygons, options.texel);
      if (polygons !== footprint.polygons)
        simplified.set(index, polygons);
    }
    for (const polygon of polygons) {
      try {
        addPolygon(builder, polygon, footprint.base, footprint.top, options.texel);
      } catch {
      }
    }
    for (const line of footprint.lines) {
      addLine(builder, line, footprint.base, footprint.top);
    }
    builder.ranges.push({
      footprint: index,
      vertex_start,
      vertex_count: builder.vertex_count - vertex_start,
      index_start,
      index_count: builder.index_count - index_start
    });
  });
  return { solid: solid.build(), glass: glass.build(), simplified };
}
function rangeBounds(mesh) {
  const bounds = new Float64Array(mesh.ranges.length * 6);
  const { positions } = mesh;
  mesh.ranges.forEach((range, index) => {
    const box = [
      Infinity,
      Infinity,
      Infinity,
      -Infinity,
      -Infinity,
      -Infinity
    ];
    const end = range.vertex_start + range.vertex_count;
    for (let vertex = range.vertex_start; vertex < end; vertex++) {
      for (let axis = 0; axis < 3; axis++) {
        const value = positions[vertex * 3 + axis];
        if (value < box[axis])
          box[axis] = value;
        if (value > box[axis + 3])
          box[axis + 3] = value;
      }
    }
    bounds.set(box, index * 6);
  });
  return bounds;
}
var _box = new Box3();
var _a = new Vector3();
var _b = new Vector3();
var _c = new Vector3();
var _point = new Vector3();
function intersectMesh(ray, mesh, bounds, both_sides = true) {
  const { positions, indices, ranges } = mesh;
  let best = null;
  for (let index = 0; index < ranges.length; index++) {
    const range = ranges[index];
    if (!range.index_count)
      continue;
    const offset = index * 6;
    _box.min.set(bounds[offset], bounds[offset + 1], bounds[offset + 2]);
    _box.max.set(bounds[offset + 3], bounds[offset + 4], bounds[offset + 5]);
    let entry = 0;
    if (!_box.containsPoint(ray.origin)) {
      if (!ray.intersectBox(_box, _point))
        continue;
      entry = ray.origin.distanceTo(_point);
    }
    if (best && entry > best.distance)
      continue;
    const end = range.index_start + range.index_count;
    for (let i = range.index_start; i < end; i += 3) {
      _a.fromArray(positions, indices[i] * 3);
      _b.fromArray(positions, indices[i + 1] * 3);
      _c.fromArray(positions, indices[i + 2] * 3);
      if (!ray.intersectTriangle(_a, _b, _c, !both_sides, _point)) {
        continue;
      }
      const distance = ray.origin.distanceTo(_point);
      if (best && distance >= best.distance)
        continue;
      best = {
        footprint: range.footprint,
        distance,
        point: _point.clone()
      };
    }
  }
  return best;
}

// libs/map-3d/src/lib/viewer.ts
var MAX_ZOOM = 20;
var MIN_ZOOM = 0.5;
var VIEW_PADDING = 0.05;
var TILT_MARGIN = 1.12;
var MIN_CAMERA_HEIGHT = 0.1;
var FIELD_OF_VIEW = 30;
var MIN_SIDE_COLOUR = 0.09;
var DEFAULT_TILT = 48;
var ISOMETRIC_TILT = 54.736;
var ISOMETRIC_BEARING = 45;
var ISOMETRIC_FIELD_OF_VIEW = 2;
var TURN_DURATION = 300;
var FLATTEN_DURATION = 800;
var MIN_LIFT = 1e-3;
var MAX_TILT = 78;
var MAX_PIXEL_RATIO = 2;
var SMOOTH_PIXEL_RATIO = 1.5;
var SETTLE_DELAY = 150;
var LABEL_CELLS = 512;
var LABEL_REACH = 0.3;
var LABEL_OUTLINE = 0.02;
var LABEL_DARK_OUTLINE = [31, 41, 55];
var LABEL_LIGHT_OUTLINE = [255, 255, 255];
var LABEL_LIGHT = 0.3;
var LABEL_OUTLINE_SHARE = 0.4;
var MAX_LABEL_OUTLINE = 6;
var LABEL_OUTLINE_OPACITY = 0.75;
var MAX_LABEL_REACH = 64;
var FILTER_REACH = 4;
var PREMULTIPLIED_BLENDING = {
  transparent: true,
  blending: CustomBlending,
  blendSrc: OneFactor,
  blendDst: OneMinusSrcAlphaFactor,
  blendSrcAlpha: OneFactor,
  blendDstAlpha: OneMinusSrcAlphaFactor
};
var _corner_point = new Vector3();
var _view_point = new Vector3();
var _screen_point = new Vector3();
var _label_point = new Vector3();
var _label_centre = new Vector3();
var _label_right = new Vector3();
var _label_up = new Vector3();
var HIGHLIGHT_LIFT = 0.03;
var LAYER_CELLS = 128;
var MAX_ANISOTROPY = 8;
var DESKTOP_TEXTURE_SIZE = 4096;
var MOBILE_TEXTURE_SIZE = 2048;
var FALLBACK_SPAN = 45;
var GLASS_OPACITY = 0.42;
var FLOOR_SATURATION = 0.5;
var FLOOR_LIGHTEN = 0.3;
var TONE_COLOUR = [0.85, 0.87, 0.91];
var POINTED_COLOUR = 2042167;
var SELECT_COLOUR = 2450411;
var HOVER_COLOUR = 16096779;
var DEBUG_COLOUR = 16711935;
var DEBUG_BOUNDS_COLOUR = [0, 200 / 255, 1];
var DEBUG_BORDER_COLOUR = [1, 0, 1];
var SVG_NS = "http://www.w3.org/2000/svg";
var ANNOTATION_DEPTH = 4;
var HIDDEN_CSS = `svg [${HIDDEN_ATTR}] { display: none !important; }`;
function layerCss(shown, unannotated) {
  const rules = unannotated ? [] : ["svg * { visibility: hidden !important; }"];
  for (let depth = 0; depth < ANNOTATION_DEPTH; depth++) {
    const above = `svg ${`[${KIND_ATTR}] `.repeat(depth)}`;
    for (const show of [true, false]) {
      const selectors = MAP_3D_KINDS.filter((kind) => shown(kind) === show).map((kind) => `${above}[${KIND_ATTR}="${kind}"]`).flatMap((selector) => [selector, `${selector} *`]);
      if (!selectors.length)
        continue;
      rules.push(`${selectors.join(", ")} { visibility: ${show ? "visible" : "hidden"} !important; }`);
    }
  }
  return `${rules.join("\n")}
${HIDDEN_CSS}`;
}
var FLOOR_CSS = layerCss((kind) => kind !== "label" && kind !== "space", true);
var LABEL_CSS = layerCss((kind) => kind === "label", false);
var SPACE_CSS = layerCss((kind) => kind === "space", false);
var ELEMENT_IDS = /* @__PURE__ */ new WeakMap();
var next_element_id = 0;
function elementId(element) {
  let id = ELEMENT_IDS.get(element);
  if (id === void 0)
    ELEMENT_IDS.set(element, id = next_element_id++);
  return id;
}
function textureKey(svg, raw = false) {
  if (raw)
    return rawTextureKey(svg);
  const parts = [];
  for (const element of Array.from(svg.querySelectorAll(`[${KIND_ATTR}], [${HIDDEN_ATTR}]`))) {
    const kind = element.getAttribute(KIND_ATTR);
    const hidden = element.hasAttribute(HIDDEN_ATTR);
    const category = kind === "label" || kind === "space" ? kind : kind ? "other" : "";
    parts.push(`${elementId(element)}:${category}:${hidden ? 1 : 0}`);
  }
  return parts.join(" ");
}
function rawTextureKey(svg) {
  const parts = ["raw"];
  for (const element of [svg, ...Array.from(svg.querySelectorAll("*"))]) {
    const values = Array.from(element.attributes).filter((attribute) => attribute.name.startsWith("data-3d-")).map((attribute) => [attribute.name, attribute.value]);
    if (values.length) {
      parts.push(`${elementId(element)}:${JSON.stringify(values)}`);
    }
  }
  return parts.join(" ");
}
function stylesReferTo3D(svg, styles) {
  if (styles.includes("data-3d-"))
    return true;
  return Array.from(svg.querySelectorAll("style")).some((style) => style.textContent?.includes("data-3d-"));
}
var RELEASE_EVENTS = /* @__PURE__ */ new Set(["click", "mouseup", "pointerup", "touchend"]);
function nearestCorner(bearing) {
  return Math.round((bearing - ISOMETRIC_BEARING) / 90) * 90 + ISOMETRIC_BEARING;
}
function turnTarget(bearing, degrees, isometric) {
  if (!isometric)
    return bearing + degrees;
  const quarters = (bearing - ISOMETRIC_BEARING) / 90;
  const next = degrees > 0 ? Math.floor(quarters + 1e-6) + 1 : Math.ceil(quarters - 1e-6) - 1;
  return next * 90 + ISOMETRIC_BEARING;
}
function turnAbout(point, centre, degrees) {
  const angle = -degrees * Math.PI / 180;
  const x = point[0] - centre[0];
  const z = point[1] - centre[1];
  return [
    centre[0] + x * Math.cos(angle) + z * Math.sin(angle),
    centre[1] - x * Math.sin(angle) + z * Math.cos(angle)
  ];
}
function panCentre(centre, zoom, bearing, aspect, across, down) {
  const step = 0.1 / zoom;
  const angle = bearing * Math.PI / 180;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  return {
    x: centre.x + step * (across * cos - down * sin),
    y: centre.y + step * aspect * (across * sin + down * cos)
  };
}
function cellGroups(pixels, columns, rows, reach) {
  const count = columns * rows;
  const covered = new Uint8Array(count);
  for (let i = 0; i < count; i++)
    if (pixels[i * 4 + 3] > 0)
      covered[i] = 1;
  const before = Math.max(0, Math.floor((reach - 1) / 2));
  const after = Math.max(0, reach - 1 - before);
  const across = new Uint8Array(count);
  for (let row = 0; row < rows; row++) {
    let in_window = 0;
    const offset = row * columns;
    for (let column = -before; column < columns + after; column++) {
      const entering = column + before;
      const leaving = column - after - 1;
      if (entering < columns && covered[offset + entering])
        in_window++;
      if (leaving >= 0 && covered[offset + leaving])
        in_window--;
      if (column >= 0 && column < columns && in_window > 0) {
        across[offset + column] = 1;
      }
    }
  }
  const grown2 = new Uint8Array(count);
  for (let column = 0; column < columns; column++) {
    let in_window = 0;
    for (let row = -before; row < rows + after; row++) {
      const entering = row + before;
      const leaving = row - after - 1;
      if (entering < rows && across[entering * columns + column]) {
        in_window++;
      }
      if (leaving >= 0 && across[leaving * columns + column])
        in_window--;
      if (row >= 0 && row < rows && in_window > 0) {
        grown2[row * columns + column] = 1;
      }
    }
  }
  const area = new Int32Array(count).fill(-1);
  let areas = 0;
  const queue = [];
  for (let start = 0; start < count; start++) {
    if (!grown2[start] || area[start] >= 0)
      continue;
    area[start] = areas;
    queue.length = 0;
    queue.push(start);
    while (queue.length) {
      const cell = queue.pop();
      const c = cell % columns;
      const r = Math.floor(cell / columns);
      for (let y = Math.max(0, r - 1); y <= Math.min(rows - 1, r + 1); y++) {
        for (let x = Math.max(0, c - 1); x <= Math.min(columns - 1, c + 1); x++) {
          const next = y * columns + x;
          if (!grown2[next] || area[next] >= 0)
            continue;
          area[next] = areas;
          queue.push(next);
        }
      }
    }
    areas++;
  }
  const group_of_area = new Int32Array(areas).fill(-1);
  const membership = new Int32Array(count).fill(-1);
  const boxes = [];
  for (let cell = 0; cell < count; cell++) {
    if (!covered[cell])
      continue;
    const c = cell % columns;
    const r = Math.floor(cell / columns);
    let group = group_of_area[area[cell]];
    if (group < 0) {
      group = group_of_area[area[cell]] = boxes.length;
      boxes.push([c, r, c, r]);
    }
    membership[cell] = group;
    const box = boxes[group];
    box[0] = Math.min(box[0], c);
    box[1] = Math.min(box[1], r);
    box[2] = Math.max(box[2], c);
    box[3] = Math.max(box[3], r);
  }
  return { boxes, membership };
}
function cellBlock(width, height, max_cells) {
  let block = 1;
  while (Math.max(Math.ceil(width / block), Math.ceil(height / block)) > max_cells) {
    block *= 2;
  }
  return block;
}
var LINEAR = Array.from({ length: 256 }, (_, value) => {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});
var SCRATCH = [];
function scratchCanvas(index, width, height) {
  const canvas = SCRATCH[index] ??= document.createElement("canvas");
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  } else {
    canvas.getContext("2d")?.clearRect(0, 0, width, height);
  }
  return canvas;
}
function strokeWidth(data, width, height) {
  let solid = 0;
  let row_runs = 0;
  let column_runs = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (data[i + 3] < 128)
        continue;
      solid++;
      if (!x || data[i - 1] < 128)
        row_runs++;
      if (!y || data[i - width * 4 + 3] < 128)
        column_runs++;
    }
  }
  if (!solid)
    return 0;
  return solid / Math.max(row_runs, column_runs);
}
function outlineLabel(canvas, max_radius) {
  const { width, height } = canvas;
  const context = canvas.getContext("2d");
  if (!context || !width || !height || max_radius < 1)
    return;
  const image = context.getImageData(0, 0, width, height);
  const { data } = image;
  const radius = Math.min(max_radius, Math.max(1, Math.round(strokeWidth(data, width, height) * LABEL_OUTLINE_SHARE)));
  const shapes = [
    scratchCanvas(0, width, height),
    scratchCanvas(1, width, height)
  ];
  const outline = scratchCanvas(2, width, height);
  const marks = scratchCanvas(3, width, height);
  const contexts = [...shapes, outline, marks].map((_) => _.getContext("2d"));
  if (contexts.some((_) => !_))
    return;
  const [light_context, dark_context, outline_context, marks_context] = contexts;
  const around_light = light_context.createImageData(width, height);
  const around_dark = dark_context.createImageData(width, height);
  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3];
    if (!alpha)
      continue;
    const light = 0.2126 * LINEAR[data[i]] + 0.7152 * LINEAR[data[i + 1]] + 0.0722 * LINEAR[data[i + 2]] > LABEL_LIGHT;
    const [target, colour] = light ? [around_light, LABEL_DARK_OUTLINE] : [around_dark, LABEL_LIGHT_OUTLINE];
    target.data[i] = colour[0];
    target.data[i + 1] = colour[1];
    target.data[i + 2] = colour[2];
    target.data[i + 3] = alpha;
  }
  light_context.putImageData(around_light, 0, 0);
  dark_context.putImageData(around_dark, 0, 0);
  const steps = 8;
  for (const shape of shapes) {
    for (let step = 0; step < steps; step++) {
      const angle = step / steps * Math.PI * 2;
      for (const distance of [radius, radius / 2]) {
        outline_context.drawImage(shape, Math.cos(angle) * distance, Math.sin(angle) * distance);
      }
    }
  }
  marks_context.putImageData(image, 0, 0);
  context.clearRect(0, 0, width, height);
  context.globalAlpha = LABEL_OUTLINE_OPACITY;
  context.drawImage(outline, 0, 0);
  context.globalAlpha = 1;
  context.drawImage(marks, 0, 0);
}
function scanOnCpu(canvas, max_cells) {
  const { width, height } = canvas;
  const context = canvas.getContext("2d");
  if (!context || !width || !height)
    return null;
  const block = cellBlock(width, height, max_cells);
  const columns = Math.ceil(width / block);
  const rows = Math.ceil(height / block);
  const pixels = new Uint8Array(columns * rows * 4);
  const data = context.getImageData(0, 0, width, height).data;
  for (let y = 0; y < height; y++) {
    const row = Math.floor(y / block);
    for (let x = 0; x < width; x++) {
      if (!data[(y * width + x) * 4 + 3])
        continue;
      const cell = row * columns + Math.floor(x / block);
      pixels[cell * 4] = 255;
      pixels[cell * 4 + 3] = 255;
    }
  }
  return {
    columns,
    rows,
    block,
    cell_u: block / width,
    cell_v: block / height,
    pixels
  };
}
function nearestDrawn(point, boxes) {
  let nearest = Math.max(0, point.y);
  for (const bounds of boxes) {
    for (let i = 0; i < bounds.length; i += 6) {
      if (!(bounds[i] <= bounds[i + 3]))
        continue;
      const dx = Math.max(bounds[i] - point.x, 0, point.x - bounds[i + 3]);
      const dy = Math.max(bounds[i + 1] - point.y, 0, point.y - bounds[i + 4]);
      const dz = Math.max(bounds[i + 2] - point.z, 0, point.z - bounds[i + 5]);
      nearest = Math.min(nearest, Math.hypot(dx, dy, dz));
    }
  }
  return nearest;
}
function coveredRuns(pixels, width, height, columns, rows) {
  const covered = new Uint8Array(columns * rows);
  for (let y = 0; y < height; y++) {
    const row = Math.min(rows - 1, Math.floor(y * rows / height));
    const offset = y * width * 4;
    for (let x = 0; x < width; x++) {
      if (!pixels[offset + x * 4 + 3])
        continue;
      const column = Math.min(columns - 1, Math.floor(x * columns / width));
      covered[row * columns + column] = 1;
    }
  }
  const grown2 = new Uint8Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      if (!covered[row * columns + column])
        continue;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const r = row + dy;
          const c = column + dx;
          if (r < 0 || r >= rows || c < 0 || c >= columns)
            continue;
          grown2[r * columns + c] = 1;
        }
      }
    }
  }
  const runs = [];
  for (let row = 0; row < rows; row++) {
    let start = -1;
    for (let column = 0; column <= columns; column++) {
      const on = column < columns && grown2[row * columns + column];
      if (on && start < 0)
        start = column;
      if (!on && start >= 0) {
        runs.push([row, start, column - 1]);
        start = -1;
      }
    }
  }
  return runs;
}
function renderPixelRatio(device) {
  return Math.min(device || 1, MAX_PIXEL_RATIO);
}
function multisampled(device) {
  return (device || 1) < SMOOTH_PIXEL_RATIO;
}
function flatDistance(depth, view_height, field_of_view, map_height) {
  const half_fov = field_of_view * Math.PI / 360;
  return depth * view_height / (2 * Math.tan(half_fov) * map_height);
}
function flattenedView(view, flat_distance, amount) {
  const part = 1 - Math.max(0, Math.min(1, amount));
  const bearing = view.bearing - Math.round(view.bearing / 360) * 360;
  return {
    tilt: view.tilt * part,
    bearing: bearing * part,
    distance: view.distance > 0 && flat_distance > 0 ? flat_distance * Math.pow(view.distance / flat_distance, part) : view.distance
  };
}
var ViewMotion = class {
  constructor(_onSettle, _delay = SETTLE_DELAY) {
    this._onSettle = _onSettle;
    this._delay = _delay;
    this.moving = false;
    this._last_frame = -Infinity;
    this._timer = null;
  }
  /**
   * Note a frame drawn after the view moved.
   * @param now Time of the frame in milliseconds
   */
  frame(now) {
    this.moving = now - this._last_frame < this._delay;
    this._last_frame = now;
    this._clearTimer();
    if (!this.moving)
      return;
    this._timer = setTimeout(() => {
      this._timer = null;
      this.moving = false;
      this._onSettle();
    }, this._delay);
  }
  dispose() {
    this._clearTimer();
    this.moving = false;
  }
  _clearTimer() {
    if (this._timer !== null)
      clearTimeout(this._timer);
    this._timer = null;
  }
};
function reducedMotion() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function isMobileDevice() {
  if (typeof window === "undefined" || !window.matchMedia)
    return false;
  return window.matchMedia("(pointer: coarse)").matches && window.matchMedia("(max-width: 1024px)").matches;
}
function cleanCssSelector(selector) {
  const escaped = selector.replace(/[!"#$%&'()*+,.\/;<=>?@[\\\]^`{|}~]/g, "\\$&");
  return escaped.split(" ").map((part) => part.replace(/^\\/, "")).join(" ");
}
function pointInRing2(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}
function distanceToSegment2(x, y, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / length)) : 0;
  return Math.hypot(x - (a[0] + dx * t), y - (a[1] + dy * t));
}
function convexHull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (sorted.length < 3)
    return sorted.map(([x, y]) => [x, y]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const out = [];
    for (const point of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], point) <= 0) {
        out.pop();
      }
      out.push(point);
    }
    out.pop();
    return out;
  };
  return [...half(sorted), ...half([...sorted].reverse())].map(([x, y]) => [
    x,
    y
  ]);
}
function elementAt(element_bounds, point) {
  let best = "";
  let best_area = Number.POSITIVE_INFINITY;
  for (const [id, bounds] of element_bounds || []) {
    if (point.x < bounds.x || point.x > bounds.x + bounds.w || point.y < bounds.y || point.y > bounds.y + bounds.h) {
      continue;
    }
    const area = bounds.w * bounds.h;
    if (area < best_area) {
      best = id;
      best_area = area;
    }
  }
  return best;
}
function shapeContains(shape, x, y, tolerance) {
  const [min_x, min_y, max_x, max_y] = shape.bbox;
  const reach = tolerance + shape.stroke_width / 2;
  if (x < min_x - reach || x > max_x + reach || y < min_y - reach || y > max_y + reach) {
    return false;
  }
  if (shape.has_fill) {
    for (const polygon of shape.polygons) {
      if (pointInRing2(x, y, polygon.outer) && !polygon.holes.some((hole) => pointInRing2(x, y, hole))) {
        return true;
      }
    }
  }
  if (!shape.has_stroke && shape.has_fill)
    return false;
  for (const sub of shape.subpaths) {
    const count = sub.points.length;
    const segments = sub.closed ? count : count - 1;
    for (let i = 0; i < segments; i++) {
      const distance = distanceToSegment2(x, y, sub.points[i], sub.points[(i + 1) % count]);
      if (distance <= reach)
        return true;
    }
  }
  return false;
}
var Map3DViewer = class {
  constructor(el, options = {}) {
    this.map = null;
    this.parsed = null;
    this.footprints = [];
    this.map_image = null;
    this.styles_string = "";
    this.center = { x: 0.5, y: 0.5 };
    this.zoom = 1;
    this.disable_zoom = false;
    this.disable_pan = false;
    this.isometric = false;
    this.onViewChange = null;
    this.onOverlaysMoved = null;
    this.onPick = null;
    this.onHover = null;
    this.debug = false;
    this.debug_info = {
      /** Pointer position on the map, 0 to 1 on each axis */
      pointer: null,
      /** ID of the smallest map element under the pointer */
      hover_id: "",
      /** ID of the map element highlighted from the debug panel */
      highlight_id: "",
      /** What the pointer is over: a raised kind with its heights, or the floor */
      surface: "",
      /** Duration of the last frame in milliseconds */
      last_draw_ms: 0,
      /** Number of frames over the last second */
      draws_last_second: 0,
      /** WebGL draw calls and triangles of the last frame */
      draw_calls: 0,
      triangles: 0
    };
    this.texture_mode = "3d";
    this._scene = new Scene();
    this._camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 5e3);
    this._raycaster = new Raycaster();
    this._texture = null;
    this._space_texture = null;
    this._labels = new Group();
    this._label_parts = [];
    this._label_cell = null;
    this._label_reach = 0;
    this._label_layer_width = 0;
    this._label_outline = 0;
    this._label_bounds = new Float64Array(0);
    this._meshes = null;
    this._simplified_by_shape = /* @__PURE__ */ new Map();
    this._bounds = null;
    this._outline_bounds = /* @__PURE__ */ new Map();
    this._width = 1;
    this._depth = 1;
    this._unit = 1;
    this._map_path = "";
    this._image_generation = 0;
    this._layer_cells = { spaces: null };
    this._layer_generation = 0;
    this._layer_pass = null;
    this._layer_geometry = { spaces: null };
    this._texture_key = null;
    this._pending_texture_key = null;
    this._image_frame_id = null;
    this._draw_frame_id = null;
    this._notify_frame_id = null;
    this._motion = new ViewMotion(() => this._queueHoverCheck());
    this._pixel_ratio_query = null;
    this._onPixelRatioChange = () => {
      this._watchPixelRatio();
      const ratio = renderPixelRatio(window.devicePixelRatio);
      if (ratio !== this._renderer.getPixelRatio())
        this._invalidate();
    };
    this._moved_since_frame = false;
    this._resize_observer = null;
    this._sized = false;
    this._view_size = { width: 1, height: 1 };
    this._overlay_instances = [];
    this._actions = [];
    this._pointed_ref = "";
    this._shapes_by_id = null;
    this._styled_css = "";
    this._has_hover_overlays = false;
    this._action_handlers = /* @__PURE__ */ new Map();
    this._action_last_triggered = /* @__PURE__ */ new Map();
    this._pointer_down = null;
    this._dragged = false;
    this._pointers = /* @__PURE__ */ new Set();
    this._hover_shape = null;
    this._highlighted = [];
    this._hovered = null;
    this._hover_pointer = null;
    this._hover_frame_id = null;
    this._top_by_id = /* @__PURE__ */ new Map();
    this._top_by_shape = /* @__PURE__ */ new Map();
    this._turn = null;
    this._turn_frame_id = null;
    this._flat = null;
    this._flat_move = null;
    this._flat_frame_id = null;
    this._lift = 1;
    this._mute = { value: 1 };
    this._labelled = Promise.resolve();
    this._pivot_bearing = 0;
    this._destroyed = false;
    this._listeners = [];
    this._debug_outlined = "";
    this._debug_cross = null;
    this._debug_draw_count = 0;
    this._debug_count_start = 0;
    this.container = el;
    this._load = options.load;
    this.container.replaceChildren();
    this.container.style.overflow = "hidden";
    this.container.style.touchAction = "none";
    this._renderer = new WebGLRenderer({
      antialias: multisampled(window.devicePixelRatio),
      alpha: true
    });
    this._renderer.setPixelRatio(renderPixelRatio(window.devicePixelRatio));
    this._watchPixelRatio();
    this._renderer.outputColorSpace = SRGBColorSpace;
    this.canvas = this._renderer.domElement;
    this.canvas.style.cssText = "position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;";
    this.container.appendChild(this.canvas);
    this.overlays = document.createElement("div");
    this.overlays.style.cssText = "position: absolute; inset: 0; z-index: 0; pointer-events: none;";
    this.container.appendChild(this.overlays);
    const floor = new MeshBasicMaterial({ transparent: true });
    floor.onBeforeCompile = (shader) => {
      shader.uniforms["mute"] = this._mute;
      shader.fragmentShader = `uniform float mute;
${shader.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
                float floor_grey = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
                diffuseColor.rgb = mix(vec3(floor_grey), diffuseColor.rgb, mix(1.0, ${FLOOR_SATURATION.toFixed(3)}, mute));
                diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), ${FLOOR_LIGHTEN.toFixed(3)} * mute);`)}`;
    };
    this._floor = new Mesh(new BufferGeometry(), floor);
    const solid = new MeshBasicMaterial({
      vertexColors: true
    });
    solid.onBeforeCompile = (shader) => {
      shader.uniforms["mute"] = this._mute;
      shader.fragmentShader = `uniform float mute;
${shader.fragmentShader.replace("#include <color_fragment>", `diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${TONE_COLOUR.map((_) => _.toFixed(3)).join(", ")}), vColor.g * mute);
                if (vColor.r < 0.99) diffuseColor.rgb = max(diffuseColor.rgb, vec3(${MIN_SIDE_COLOUR.toFixed(3)}));
                diffuseColor.rgb *= vColor.r;`)}`;
    };
    this._solid = new Mesh(new BufferGeometry(), solid);
    this._glass = new Mesh(new BufferGeometry(), new MeshBasicMaterial({
      vertexColors: true,
      side: DoubleSide,
      transparent: true,
      opacity: GLASS_OPACITY,
      depthWrite: false
    }));
    this._spaces = new Mesh(new BufferGeometry(), new MeshBasicMaterial(__spreadProps(__spreadValues({}, PREMULTIPLIED_BLENDING), {
      depthWrite: false,
      // Lies in the plane of the floor and is drawn over it
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    })));
    this._glass_depth = new Mesh(new BufferGeometry(), new MeshBasicMaterial({
      transparent: true,
      colorWrite: false,
      side: DoubleSide
    }));
    this._floor.renderOrder = -4;
    this._glass.renderOrder = -3;
    this._glass_depth.renderOrder = -2;
    this._spaces.renderOrder = -1;
    this._spaces.visible = false;
    this._selection = this._outline(SELECT_COLOUR);
    this._selection_fill = this._tint(SELECT_COLOUR, 0.4);
    this._hover = this._outline(HOVER_COLOUR);
    this._hover_fill = this._tint(HOVER_COLOUR, 0.25);
    this._pointed = this._outline(POINTED_COLOUR);
    this._pointed_fill = this._tint(16777215, 0.3);
    this._debug_bounds = new LineSegments(new BufferGeometry(), new LineBasicMaterial({
      vertexColors: true,
      depthTest: false,
      transparent: true,
      opacity: 0.6
    }));
    this._debug_bounds.renderOrder = 8;
    this._debug_bounds.frustumCulled = false;
    this._debug_bounds.visible = false;
    this._debug_highlight = this._outline(DEBUG_COLOUR);
    this._debug_highlight_fill = this._tint(DEBUG_COLOUR, 0.25);
    this._floor.visible = false;
    this._scene.add(this._floor, this._solid, this._glass, this._glass_depth, this._spaces, this._labels, this._pointed_fill, this._hover_fill, this._selection_fill, this._pointed, this._hover, this._selection, this._debug_bounds, this._debug_highlight_fill, this._debug_highlight);
    this._controls = new OrbitControls(this._camera);
    this._listen(this.container, "pointerdown", (e) => {
      const event = e;
      if (event.isTrusted)
        return;
      try {
        this.container.setPointerCapture(event.pointerId);
      } catch {
        event.stopImmediatePropagation();
      }
    });
    this._controls.connect(this.container);
    this._controls.screenSpacePanning = false;
    this._controls.zoomToCursor = true;
    this._controls.minPolarAngle = 0;
    this._controls.maxPolarAngle = MAX_TILT * Math.PI / 180;
    this._controls.mouseButtons = {
      LEFT: MOUSE.PAN,
      MIDDLE: MOUSE.DOLLY,
      RIGHT: MOUSE.ROTATE
    };
    this._controls.touches = { ONE: TOUCH.PAN, TWO: TOUCH.DOLLY_ROTATE };
    this._controls.addEventListener("change", () => this._onControls());
    this._resize_observer = new ResizeObserver(() => this._onResize());
    this._resize_observer.observe(this.canvas);
    this._listen(this.container, "pointerdown", (e) => {
      const event = e;
      this._cancelTurn();
      if (event.isPrimary)
        this._pointers.clear();
      this._dragged = this._pointers.size > 0;
      this._pointers.add(event.pointerId);
      this._pointer_down = { x: event.clientX, y: event.clientY };
      this._cancelHoverFrame();
      if (this.overlays.contains(event.target) && this.container.hasPointerCapture(event.pointerId)) {
        this.container.releasePointerCapture(event.pointerId);
      }
    });
    const page = this.container.ownerDocument || document;
    for (const name of ["pointerup", "pointercancel"]) {
      this._listen(page, name, (e) => {
        this._pointers.delete(e.pointerId);
        if (this._dragged)
          this._queueHoverCheck();
      });
    }
    this._listen(this.container, "click", (e) => this._onClick(e));
    this._listen(this.container, "pointermove", (e) => this._onPointerMove(e));
    this._listen(this.container, "pointerleave", () => {
      this._cancelHoverFrame();
      this._hover_pointer = null;
      this._setHover(null);
      this._showHoverOverlays(null);
      this._setPointed(null);
      if (this.debug)
        this._setDebugPointer(null, null);
    });
    this._listen(this.canvas, "webglcontextrestored", () => {
      this._texture_key = null;
      this._pending_texture_key = null;
      this._setTextures(null, null, null);
      this._renderMapImage();
      this._invalidate();
    });
    this._onResize();
    this._placeCamera(DEFAULT_TILT, 0);
  }
  /**
   * Degrees the camera is tilted from straight down. For a flattened map,
   * the tilt of its 3D view.
   */
  get tilt() {
    if (this._flat)
      return this._flat.tilt;
    const offset = this._camera.position.clone().sub(this._controls.target);
    return Math.atan2(Math.hypot(offset.x, offset.z), offset.y) * 180 / Math.PI;
  }
  /** Degrees the view is rotated clockwise from the map's own orientation */
  get bearing() {
    if (this._flat)
      return this._flat.bearing;
    const offset = this._camera.position.clone().sub(this._controls.target);
    return -Math.atan2(offset.x, offset.z) * 180 / Math.PI;
  }
  get overlay_count() {
    return this._overlay_instances.length;
  }
  /** Width over depth of the map on show */
  get aspect() {
    return this._width / this._depth || 1;
  }
  /** SVG user units per metre of the map on show */
  get unit() {
    return this._unit;
  }
  /** Size in metres of the map on show */
  get size() {
    return { width: this._width, depth: this._depth };
  }
  async setMap(path) {
    if (!this._load)
      throw new Error("No map loader");
    this._map_path = path;
    const map = await this._load(path);
    if (this._map_path !== path || this._destroyed)
      return;
    this.setMapData(map);
    if (!await this.draw())
      throw new Error("Failed to draw the map");
  }
  /**
   * Show a map that is already loaded.
   * @param parsed The map already parsed, to share it with an editing session
   */
  setMapData(map, parsed) {
    const next = parsed || parseMap(map.raw_data);
    this.map = map;
    this.parsed = next;
    this._image_generation++;
    this._texture_key = null;
    this._pending_texture_key = null;
    this._setTextures(null, null, null);
    this._highlighted = [];
    this._hovered = null;
    this._hover_shape = null;
    this._setOutline(this._selection, this._selection_fill, []);
    this._setOutline(this._hover, this._hover_fill, []);
    this._shapes_by_id = null;
    this._pointed_ref = "";
    this._setOutline(this._pointed, this._pointed_fill, []);
    this.container.style.cursor = "";
    this.debug_info.hover_id = "";
    this.debug_info.surface = "";
    this._debug_outlined = "";
    this.refresh();
    this._queueHoverCheck();
  }
  /**
   * Draw the map's textures now, not on the next frame. Resolves `false`
   * when the browser cannot draw the map, and `true` when drawn or when a
   * later change replaced this drawing.
   */
  draw() {
    if (this._image_frame_id !== null) {
      cancelAnimationFrame(this._image_frame_id);
      this._image_frame_id = null;
    }
    return this._doRenderMapImage();
  }
  /**
   * Rebuild the raised elements from the annotations on the parsed map.
   * Call after changing them.
   */
  refresh() {
    if (!this.parsed)
      return;
    const { view_box, svg } = this.parsed;
    const span = Math.max(view_box.width, view_box.height);
    const { tilt, bearing } = this;
    this._unit = mapUnit(svg) || span / FALLBACK_SPAN;
    this._width = view_box.width / this._unit;
    this._depth = view_box.height / this._unit;
    this.footprints = footprintsOf(this.parsed, mapUnit(svg));
    const texture_size = this._textureSize();
    this._meshes = buildMesh(this.footprints, {
      width: this._width,
      depth: this._depth,
      texel: this._width / texture_size.width
    });
    this._bounds = {
      solid: rangeBounds(this._meshes.solid),
      glass: rangeBounds(this._meshes.glass)
    };
    this._setGeometry(this._solid, this._meshes.solid, this._bounds.solid);
    this._setGeometry(this._glass, this._meshes.glass, this._bounds.glass);
    this._glass_depth.geometry = this._glass.geometry;
    this._glass_depth.visible = this._glass.visible;
    const floor = new BufferGeometry();
    floor.setAttribute("position", new BufferAttribute(new Float32Array([
      0,
      0,
      0,
      this._width,
      0,
      0,
      this._width,
      0,
      this._depth,
      0,
      0,
      this._depth
    ]), 3));
    floor.setAttribute("uv", new BufferAttribute(new Float32Array([0, 1, 1, 1, 1, 0, 0, 0]), 2));
    floor.setIndex([0, 2, 1, 0, 3, 2]);
    const previous_floor = this._floor.geometry;
    this._floor.geometry = floor;
    this._setLayerGeometry();
    this._setLabels();
    previous_floor.dispose();
    this._top_by_id.clear();
    this._top_by_shape.clear();
    this._simplified_by_shape.clear();
    for (const [index, polygons] of this._meshes.simplified) {
      this._simplified_by_shape.set(this.footprints[index].shape, polygons);
    }
    for (const footprint of this.footprints) {
      this._top_by_shape.set(footprint.shape, footprint.top);
      let current = footprint.element;
      while (current) {
        const id = current.getAttribute("id");
        if (id) {
          this._top_by_id.set(id, Math.max(this._top_by_id.get(id) || 0, footprint.top));
        }
        current = current.parentElement;
      }
    }
    this._placeCamera(tilt, bearing);
    if (this._highlighted.length) {
      this._setOutline(this._selection, this._selection_fill, this._highlighted);
    }
    if (this._hovered) {
      this._setOutline(this._hover, this._hover_fill, [this._hovered]);
    }
    if (this.debug) {
      this._drawDebugBounds();
      this._outlineDebug(true);
    }
    const key = this._textureKey();
    const cell = this._label_cell;
    const regroup = !!cell && (this._labelReach(...cell) !== this._label_reach || this._outlineRadius(this._label_layer_width) !== this._label_outline);
    if (regroup)
      this._texture_key = null;
    if (key !== this._texture_key && key !== this._pending_texture_key) {
      this._renderMapImage();
    }
    this._invalidate();
  }
  setCenter(point) {
    const center = {
      x: Math.max(0, Math.min(1, point.x)),
      y: Math.max(0, Math.min(1, point.y))
    };
    if (Math.abs(center.x - this.center.x) < 1e-6 && Math.abs(center.y - this.center.y) < 1e-6) {
      return;
    }
    this.center = center;
    const target = this._controls.target;
    const dx = center.x * this._width - target.x;
    const dz = center.y * this._depth - target.z;
    target.x += dx;
    target.z += dz;
    this._camera.position.x += dx;
    this._camera.position.z += dz;
    this._moved();
  }
  setZoom(new_zoom) {
    new_zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, new_zoom));
    if (Math.abs(new_zoom - this.zoom) < 1e-6)
      return;
    this.zoom = new_zoom;
    this._applyZoom();
    this._moved();
  }
  /**
   * Set the camera angles in degrees, keeping the zoom. An isometric view
   * keeps its tilt and turns about the middle of the map.
   */
  setAngles(tilt, bearing) {
    this._cancelTurn();
    if (this.isometric)
      tilt = ISOMETRIC_TILT;
    let turned = bearing - this.bearing;
    turned -= Math.round(turned / 360) * 360;
    const tilted = Math.max(0.01, Math.min(MAX_TILT, tilt)) - this.tilt;
    if (Math.abs(turned) < 1e-4 && Math.abs(tilted) < 1e-4)
      return;
    this._placeCamera(tilt, bearing);
    this._moved();
    this._notifyViewChange();
  }
  /**
   * Turn the map on screen as a short animation, by an angle in degrees
   * clockwise. An isometric view turns the same way to the next corner of
   * the map, about the middle of the map.
   */
  turnBy(degrees) {
    degrees = -degrees;
    const tilt = this.isometric ? ISOMETRIC_TILT : this.tilt;
    const from = this.bearing;
    let target = this._turn ? this._turn.to : from;
    target += Math.round((from - target) / 360) * 360;
    const to = turnTarget(target, degrees, this.isometric);
    this._cancelTurn();
    if (reducedMotion())
      return this.setAngles(tilt, to);
    this._turn = { tilt, from, to, start: performance.now() };
    this._stepTurn();
  }
  /** Whole map in view from the default angle */
  resetView() {
    this._cancelTurn();
    this.zoom = 1;
    this.center = { x: 0.5, y: 0.5 };
    if (this.isometric)
      this._placeCamera(ISOMETRIC_TILT, ISOMETRIC_BEARING);
    else
      this._placeCamera(DEFAULT_TILT, 0);
    this._moved();
  }
  /**
   * Lock the view to an isometric one, or free it again. Locked, the tilt
   * is fixed and there is no perspective. The map can be moved, zoomed
   * and turned, and it turns about its middle.
   */
  setIsometric(isometric) {
    if (isometric === this.isometric)
      return;
    this._cancelTurn();
    const bearing = isometric ? nearestCorner(this.bearing) : this.bearing;
    this.isometric = isometric;
    this._camera.fov = isometric ? ISOMETRIC_FIELD_OF_VIEW : FIELD_OF_VIEW;
    this._camera.updateProjectionMatrix();
    const tilt = ISOMETRIC_TILT * Math.PI / 180;
    this._controls.minPolarAngle = isometric ? tilt : 0;
    this._controls.maxPolarAngle = isometric ? tilt : MAX_TILT * Math.PI / 180;
    this._pivot_bearing = bearing;
    this._placeCamera(isometric ? ISOMETRIC_TILT : DEFAULT_TILT, bearing);
    this._moved();
    this._notifyViewChange();
  }
  /**
   * Show the map as a flat drawing of it: seen from straight above with
   * no turn, nothing raised, and in the colours of the drawing. It stays
   * so until `raise` is called, and takes no input meanwhile.
   * @param height Height in CSS pixels at which the flat drawing shows the
   * whole map at zoom 1
   */
  flatten(height) {
    this._cancelFlatMove();
    const { tilt, bearing } = this;
    this._flat = { amount: 1, tilt, bearing, height };
    this._applyFlat(tilt, bearing);
  }
  /**
   * Raise a flattened map into its 3D view, as an animation. Resolves once
   * the map is in its 3D view, or when another change takes over.
   */
  raise() {
    if (!this._flat)
      return Promise.resolve();
    return this._moveFlat(0);
  }
  /**
   * Flatten the 3D view into the flat drawing of the map, as an animation.
   * The map then stays flat. Resolves once it is flat, or when another
   * change takes over.
   * @param height Height in CSS pixels at which the flat drawing shows the
   * whole map at zoom 1
   */
  lower(height) {
    this._cancelTurn();
    const { tilt, bearing } = this;
    this._flat = { amount: this._flat?.amount ?? 0, tilt, bearing, height };
    return this._moveFlat(1);
  }
  /** Whether the map is flattened, or changing to or from its flat drawing */
  get flattened() {
    return !!this._flat;
  }
  /**
   * Resolves once the labels of the map as it was last drawn are on show,
   * which is some time after its textures are.
   */
  ready() {
    return this._labelled;
  }
  /**
   * A copy of the view as it is drawn now, without the content placed over
   * the map, or `null` when it cannot be copied.
   */
  snapshot() {
    if (this._destroyed || !this.canvas.width || !this.canvas.height) {
      return null;
    }
    const copy = document.createElement("canvas");
    copy.width = this.canvas.width;
    copy.height = this.canvas.height;
    const context = copy.getContext("2d");
    if (!context)
      return null;
    this._drawFrame(performance.now());
    context.drawImage(this.canvas, 0, 0);
    return copy;
  }
  setFixedResolution(_megapixels) {
  }
  setOptions(options) {
    this.disable_zoom = !!options?.disable_zoom;
    this.disable_pan = !!options?.disable_pan;
    this._controls.enableZoom = !this.disable_zoom;
    this._controls.enablePan = !this.disable_pan;
    this._controls.enableRotate = this._canRotate();
  }
  /**
   * Draw debugging info over the map: the map border, the bounds of each
   * element at the height of its top, a mark at the centre of the view and
   * an outline of the element under the pointer. Clicks are logged.
   */
  setDebug(enabled) {
    if (enabled === this.debug)
      return;
    this.debug = enabled;
    this._debug_draw_count = 0;
    this._debug_count_start = performance.now();
    if (enabled) {
      const cross = document.createElement("div");
      cross.style.cssText = "position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); pointer-events: none; z-index: 1;";
      cross.innerHTML = `<svg width="17" height="17" viewBox="0 0 17 17"><path d="M0 8.5h17M8.5 0v17" stroke="#f00" /></svg>`;
      this.container.appendChild(cross);
      this._debug_cross = cross;
      this._drawDebugBounds();
      this._queueHoverCheck();
    } else {
      this._debug_cross?.remove();
      this._debug_cross = null;
      this._debug_bounds.visible = false;
      this.debug_info.pointer = null;
      this.debug_info.hover_id = "";
      this.debug_info.highlight_id = "";
      this.debug_info.surface = "";
    }
    this._outlineDebug();
    this._invalidate();
  }
  /** Outline a map element while debug mode is on, or none for '' */
  setDebugHighlight(ref) {
    if (this.debug_info.highlight_id === ref)
      return;
    this.debug_info.highlight_id = ref;
    this._outlineDebug();
  }
  /** Pan along the screen, in steps of a tenth of the view. */
  panBy(across, down) {
    this.setCenter(panCentre(this.center, this.zoom, this.bearing, this.aspect, across, down));
    this._notifyViewChange();
  }
  focusOn(ref) {
    const bounds = this.map?.element_bounds.get(ref);
    if (!bounds)
      return;
    this.setCenter({
      x: bounds.x + bounds.w / 2,
      y: bounds.y + bounds.h / 2
    });
    this._notifyViewChange();
  }
  /**
   * Outline drawn elements as selected, and clear the hovered one. The
   * same selection again draws nothing new.
   */
  setHighlight(selected) {
    const same = selected.length === this._highlighted.length && selected.every((shape, i) => shape === this._highlighted[i]);
    if (!same) {
      this._highlighted = [...selected];
      this._setOutline(this._selection, this._selection_fill, selected);
    }
    this.setHover(null);
  }
  /** Outline one drawn element as hovered, or none. The same one again draws nothing new. */
  setHover(hover) {
    if (hover === this._hovered)
      return;
    this._hovered = hover;
    this._setOutline(this._hover, this._hover_fill, hover ? [hover] : []);
  }
  setOverlays(overlays) {
    const old_wrappers = /* @__PURE__ */ new Map();
    for (const { overlay, element } of this._overlay_instances) {
      if (typeof overlay.contents === "string")
        element.remove();
      else
        old_wrappers.set(overlay.contents, element);
    }
    this._overlay_instances = [];
    const wrappers = [];
    for (const overlay of overlays) {
      const reused = typeof overlay.contents === "string" ? void 0 : old_wrappers.get(overlay.contents);
      if (reused)
        old_wrappers.delete(overlay.contents);
      const element = reused || document.createElement("div");
      element.style.cssText = "position: absolute; top: 0; left: 0; display: flex; align-items: center; justify-content: center; transform-origin: center center; pointer-events: none;";
      if (overlay.z_index != null) {
        element.style.zIndex = `${overlay.z_index}`;
      }
      element.classList.add(MAP_OVERLAY_CLASS);
      element.classList.toggle("map-overlay-hover", !!overlay.hover);
      element.classList.remove("map-overlay-hovered");
      if (typeof overlay.contents === "string") {
        element.innerHTML = overlay.contents;
      } else if (overlay.contents.parentNode !== element) {
        element.appendChild(overlay.contents);
      }
      wrappers.push(element);
      this._overlay_instances.push({ overlay, element });
    }
    this._has_hover_overlays = overlays.some((_) => _.hover);
    for (const element of old_wrappers.values())
      element.remove();
    let expected = this.overlays.firstChild;
    for (const element of wrappers) {
      if (element === expected) {
        expected = element.nextSibling;
      } else {
        this.overlays.insertBefore(element, expected);
      }
    }
    this._updateOverlayPositions();
    this._queueHoverCheck();
  }
  setActions(actions) {
    for (const [event_name, handler] of this._action_handlers) {
      this.container.removeEventListener(event_name, handler);
    }
    this._action_handlers.clear();
    this._action_last_triggered.clear();
    this._actions = actions;
    const event_names = new Set(actions.flatMap((_) => _.events));
    for (const event_name of event_names) {
      const handler = (e) => this._handleActionEvent(event_name, e);
      this._action_handlers.set(event_name, handler);
      this.container.addEventListener(event_name, handler);
    }
  }
  /** Apply CSS to the map's SVG elements. Mapping of CSS selector to declarations. */
  setStyles(styles) {
    let style_content = "";
    let styled = "";
    for (const [selector, css_text] of Object.entries(styles)) {
      if (!css_text)
        continue;
      const clean = cleanCssSelector(selector);
      style_content += `svg ${clean} { ${css_text} }
`;
      if (/(^|[;\s])fill\s*:/.test(css_text) && !clean.includes(",")) {
        styled += `svg ${clean}, svg ${clean} * { visibility: visible !important; }
`;
      }
    }
    if (style_content !== this.styles_string) {
      this.styles_string = style_content;
      this._styled_css = styled;
      this._renderMapImage();
    }
  }
  destroy() {
    this._destroyed = true;
    this._map_path = "";
    this._image_generation++;
    this._resize_observer?.disconnect();
    this._resize_observer = null;
    this._motion.dispose();
    this._pixel_ratio_query?.removeEventListener("change", this._onPixelRatioChange);
    this._pixel_ratio_query = null;
    for (const [target, name, handler] of this._listeners) {
      target.removeEventListener(name, handler);
    }
    this._listeners = [];
    for (const [event_name, handler] of this._action_handlers) {
      this.container.removeEventListener(event_name, handler);
    }
    this._action_handlers.clear();
    this._actions = [];
    for (const id of [
      this._image_frame_id,
      this._draw_frame_id,
      this._notify_frame_id,
      this._turn_frame_id,
      this._hover_frame_id
    ]) {
      if (id !== null)
        cancelAnimationFrame(id);
    }
    this._cancelFlatMove();
    for (const instance of this._overlay_instances) {
      instance.element.remove();
    }
    this._overlay_instances = [];
    this._controls.dispose();
    const geometries = new Set([this._layer_geometry.spaces].filter((geometry) => !!geometry));
    this._clearLabels();
    for (const object of [
      this._floor,
      this._solid,
      this._glass,
      this._glass_depth,
      this._spaces,
      this._selection,
      this._selection_fill,
      this._hover,
      this._hover_fill,
      this._pointed,
      this._pointed_fill,
      this._debug_bounds,
      this._debug_highlight,
      this._debug_highlight_fill
    ]) {
      geometries.add(object.geometry);
      object.material.dispose();
    }
    for (const geometry of geometries)
      geometry.dispose();
    this._layer_pass?.material.dispose();
    this._layer_pass?.quad.geometry.dispose();
    this._layer_pass = null;
    this._texture?.dispose();
    this._space_texture?.dispose();
    this._renderer.dispose();
    this._renderer.forceContextLoss();
    this.map_image = null;
    this.container.replaceChildren();
  }
  /** Animate how flat the map is to an amount, from where it is now. */
  _moveFlat(to) {
    this._cancelFlatMove();
    const flat = this._flat;
    if (!flat)
      return Promise.resolve();
    const from = flat.amount;
    if (reducedMotion() || from === to) {
      this._endFlatMove(to);
      return Promise.resolve();
    }
    return new Promise((done) => {
      this._flat_move = {
        from,
        to,
        start: performance.now(),
        duration: FLATTEN_DURATION * Math.abs(to - from),
        done
      };
      this._stepFlat();
    });
  }
  _stepFlat() {
    const move = this._flat_move;
    const flat = this._flat;
    if (!move || !flat || this._destroyed)
      return;
    const progress = Math.min(1, (performance.now() - move.start) / move.duration);
    if (progress >= 1) {
      this._flat_move = null;
      this._endFlatMove(move.to);
      return move.done();
    }
    const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    flat.amount = move.from + (move.to - move.from) * eased;
    this._applyFlat(flat.tilt, flat.bearing);
    this._flat_frame_id = requestAnimationFrame(() => {
      this._flat_frame_id = null;
      this._stepFlat();
    });
  }
  /** Leave the map as flat as an amount. At 0 it is the 3D view again. */
  _endFlatMove(amount) {
    const flat = this._flat;
    if (!flat)
      return;
    const { tilt, bearing } = flat;
    flat.amount = amount;
    if (amount <= 0)
      this._flat = null;
    this._applyFlat(tilt, bearing);
    if (!this._flat) {
      this._notifyViewChange();
      this._queueHoverCheck();
    }
  }
  _cancelFlatMove() {
    if (this._flat_frame_id !== null) {
      cancelAnimationFrame(this._flat_frame_id);
    }
    this._flat_frame_id = null;
    const move = this._flat_move;
    this._flat_move = null;
    move?.done();
  }
  /**
   * Draw the map as flat as it now is: the height of what is raised, the
   * colours, and the camera, for a 3D view at the angles given in degrees.
   */
  _applyFlat(tilt, bearing) {
    const amount = this._flat?.amount ?? 0;
    this._lift = Math.max(MIN_LIFT, 1 - amount);
    for (const object of [
      this._solid,
      this._glass,
      this._glass_depth,
      this._selection,
      this._selection_fill,
      this._hover,
      this._hover_fill,
      this._pointed,
      this._pointed_fill,
      this._debug_bounds,
      this._debug_highlight,
      this._debug_highlight_fill
    ]) {
      object.scale.y = this._lift;
    }
    this._mute.value = 1 - amount;
    this._controls.enabled = !this._flat;
    this._placeCamera(tilt, bearing);
    this._moved();
  }
  _stepTurn() {
    const turn = this._turn;
    if (!turn || this._destroyed)
      return;
    const progress = Math.min(1, (performance.now() - turn.start) / TURN_DURATION);
    const eased = 1 - Math.pow(1 - progress, 3);
    this._placeCamera(turn.tilt, turn.from + (turn.to - turn.from) * eased);
    this._moved();
    this._notifyViewChange();
    if (progress >= 1) {
      this._turn = null;
      return;
    }
    this._turn_frame_id = requestAnimationFrame(() => {
      this._turn_frame_id = null;
      this._stepTurn();
    });
  }
  _cancelTurn() {
    if (this._turn_frame_id !== null) {
      cancelAnimationFrame(this._turn_frame_id);
    }
    this._turn_frame_id = null;
    this._turn = null;
  }
  _canRotate() {
    return !(this.disable_zoom && this.disable_pan);
  }
  _listen(target, name, handler) {
    target.addEventListener(name, handler);
    this._listeners.push([target, name, handler]);
  }
  _outline(colour) {
    const lines = new LineSegments(new BufferGeometry(), new LineBasicMaterial({
      color: colour,
      depthTest: false,
      transparent: true
    }));
    lines.renderOrder = 10;
    lines.frustumCulled = false;
    return lines;
  }
  /** A see-through colour drawn over elements to mark them */
  _tint(colour, opacity) {
    const mesh = new Mesh(new BufferGeometry(), new MeshBasicMaterial({
      color: colour,
      opacity,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: DoubleSide
    }));
    mesh.renderOrder = 9;
    mesh.frustumCulled = false;
    mesh.visible = false;
    return mesh;
  }
  _setGeometry(mesh, data, bounds) {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(data.positions, 3));
    geometry.setAttribute("uv", new BufferAttribute(data.uvs, 2));
    geometry.setAttribute("color", new BufferAttribute(data.colors, 3));
    geometry.setIndex(new BufferAttribute(data.indices, 1));
    const box = new Box3();
    for (let i = 0; i < bounds.length; i += 6) {
      if (!(bounds[i] <= bounds[i + 3]))
        continue;
      box.expandByPoint(new Vector3(bounds[i], bounds[i + 1], bounds[i + 2]));
      box.expandByPoint(new Vector3(bounds[i + 3], bounds[i + 4], bounds[i + 5]));
    }
    geometry.boundingSphere = box.isEmpty() ? new Sphere() : box.getBoundingSphere(new Sphere());
    mesh.geometry.dispose();
    mesh.geometry = geometry;
    mesh.visible = data.indices.length > 0;
  }
  /** Outline drawn elements at the height of their tops, and tint the areas they fill. */
  _setOutline(lines, fill, shapes) {
    const positions = [];
    const fill_positions = [];
    const fill_indices = [];
    const view_box = this.parsed?.view_box;
    if (view_box) {
      const metres = (point) => [
        (point[0] - view_box.x) / this._unit,
        (point[1] - view_box.y) / this._unit
      ];
      for (const shape of shapes) {
        if (isHidden(shape.element))
          continue;
        const y = (this._top_by_shape.get(shape.index) || 0) + HIGHLIGHT_LIFT;
        const simplified = this._simplified_by_shape.get(shape.index);
        const outlines = simplified ? simplified.flatMap((polygon) => [polygon.outer, ...polygon.holes].map((points) => ({
          points,
          closed: true
        }))) : shape.subpaths.map((sub) => ({
          points: sub.points.map(metres),
          closed: sub.closed
        }));
        for (const { points, closed } of outlines) {
          const count = points.length;
          const segments = closed ? count : count - 1;
          for (let i = 0; i < segments; i++) {
            const [ax, az] = points[i];
            const [bx, bz] = points[(i + 1) % count];
            positions.push(ax, y, az, bx, y, bz);
          }
        }
        if (!shape.has_fill)
          continue;
        const polygons = simplified || shape.polygons.map((polygon) => ({
          outer: polygon.outer.map(metres),
          holes: polygon.holes.map((hole) => hole.map(metres))
        }));
        for (const polygon of polygons) {
          const first = fill_positions.length / 3;
          for (const ring of [polygon.outer, ...polygon.holes]) {
            for (const [px, pz] of ring) {
              fill_positions.push(px, y, pz);
            }
          }
          try {
            const faces = ShapeUtils.triangulateShape(polygon.outer.map((p) => new Vector2(p[0], p[1])), polygon.holes.map((hole) => hole.map((p) => new Vector2(p[0], p[1]))));
            for (const [a, b, c] of faces) {
              fill_indices.push(first + a, first + b, first + c);
            }
          } catch {
          }
        }
      }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
    lines.geometry.dispose();
    lines.geometry = geometry;
    lines.visible = positions.length > 0;
    const fill_geometry = new BufferGeometry();
    fill_geometry.setAttribute("position", new BufferAttribute(new Float32Array(fill_positions), 3));
    fill_geometry.setIndex(fill_indices);
    fill.geometry.dispose();
    fill.geometry = fill_geometry;
    fill.visible = fill_indices.length > 0;
    const box = [
      Infinity,
      Infinity,
      Infinity,
      -Infinity,
      -Infinity,
      -Infinity
    ];
    for (const list of [positions, fill_positions]) {
      for (let i = 0; i < list.length; i++) {
        const axis = i % 3;
        box[axis] = Math.min(box[axis], list[i]);
        box[axis + 3] = Math.max(box[axis + 3], list[i]);
      }
    }
    this._outline_bounds.set(lines, new Float64Array(box));
    this._invalidate();
  }
  /** Distance from the target at which the whole map fits the view */
  _fitDistance() {
    const half_fov = this._camera.fov * Math.PI / 360;
    const aspect = this._camera.aspect || 1;
    let across = this._width;
    let up = this._depth;
    let margin = TILT_MARGIN;
    if (this.isometric) {
      across = (this._width + this._depth) / Math.SQRT2;
      up = across * Math.cos(ISOMETRIC_TILT * Math.PI / 180);
      margin = 1;
    }
    const by_height = up / 2 / Math.tan(half_fov);
    const by_width = across / 2 / (Math.tan(half_fov) * aspect);
    return Math.max(by_height, by_width) * margin / (1 - VIEW_PADDING * 2);
  }
  /** Keep the near and far planes close around the map, for depth precision at any distance */
  _fitClipPlanes() {
    const camera = this._camera;
    const distance = camera.position.distanceTo(this._controls.target);
    const reach = Math.hypot(this._width, this._depth) + MAX_HEIGHT * 2;
    const far = distance + reach;
    const nearest = this._bounds ? nearestDrawn(camera.position, [
      this._bounds.solid,
      this._bounds.glass,
      ...this._outline_bounds.values(),
      this._label_bounds
    ]) : camera.position.y;
    const tan_up = Math.tan(camera.fov * Math.PI / 360);
    const tan_across = tan_up * (camera.aspect || 1);
    const corner = 1 / Math.sqrt(1 + tan_up ** 2 + tan_across ** 2);
    const near = Math.min(far / 2, Math.max(far / 2e4, distance - reach, (nearest - HIGHLIGHT_LIFT * 2) * corner * 0.95));
    if (near === this._camera.near && far === this._camera.far)
      return;
    this._camera.near = near;
    this._camera.far = far;
    this._camera.updateProjectionMatrix();
  }
  _applyLimits() {
    const fit = this._fitDistance();
    this._controls.minDistance = fit / MAX_ZOOM;
    this._controls.maxDistance = fit / MIN_ZOOM;
  }
  /** Put the camera at the distance the zoom gives, at the angles it has. */
  _applyZoom() {
    if (this._flat)
      return this._placeCamera(this.tilt, this.bearing);
    const offset = this._camera.position.clone().sub(this._controls.target);
    if (!(offset.lengthSq() > 0))
      return;
    offset.setLength(this._fitDistance() / this.zoom);
    this._camera.position.copy(this._controls.target).add(offset);
  }
  /**
   * Place the camera for a tilt and bearing of the 3D view, in degrees. A
   * flattened map keeps them as the angles of its 3D view, and its camera
   * goes part of the way to straight above.
   */
  _placeCamera(tilt, bearing) {
    tilt = Math.max(0.01, Math.min(MAX_TILT, tilt));
    let view = { tilt, bearing, distance: this._fitDistance() / this.zoom };
    this._pivot(bearing);
    const flat = this._flat;
    if (flat) {
      flat.tilt = tilt;
      flat.bearing = bearing;
      view = flattenedView(view, flatDistance(this._depth, this._view_size.height, this._camera.fov, flat.height * this.zoom), flat.amount);
    }
    const polar = Math.max(0.01, view.tilt) * Math.PI / 180;
    const azimuth = -view.bearing * Math.PI / 180;
    const distance = view.distance;
    const target = this._controls.target.set(this.center.x * this._width, 0, this.center.y * this._depth);
    this._camera.position.set(target.x + distance * Math.sin(polar) * Math.sin(azimuth), distance * Math.cos(polar), target.z + distance * Math.sin(polar) * Math.cos(azimuth));
    this._camera.lookAt(target);
    this._applyLimits();
  }
  /**
   * Move the centre of an isometric view for a turn to a bearing, so the
   * map turns about its middle and not about the centre of the view.
   */
  _pivot(bearing) {
    let turned = bearing - this._pivot_bearing;
    turned -= Math.round(turned / 360) * 360;
    this._pivot_bearing = bearing;
    if (!this.isometric || Math.abs(turned) < 1e-6)
      return;
    const [x, z] = turnAbout([this.center.x * this._width, this.center.y * this._depth], [this._width / 2, this._depth / 2], turned);
    this.center = {
      x: Math.max(0, Math.min(1, x / this._width)),
      y: Math.max(0, Math.min(1, z / this._depth))
    };
  }
  _onControls() {
    const target = this._controls.target;
    if (this.isometric) {
      const offset = this._camera.position.clone().sub(target);
      this.center = {
        x: target.x / this._width,
        y: target.z / this._depth
      };
      this._pivot(this.bearing);
      target.set(this.center.x * this._width, 0, this.center.y * this._depth);
      this._camera.position.copy(target).add(offset);
    } else
      this._pivot_bearing = this.bearing;
    const x = Math.max(0, Math.min(this._width, target.x));
    const z = Math.max(0, Math.min(this._depth, target.z));
    if (x !== target.x || z !== target.z || target.y !== 0) {
      this._camera.position.x += x - target.x;
      this._camera.position.z += z - target.z;
      this._camera.position.y = Math.max(MIN_CAMERA_HEIGHT, this._camera.position.y - target.y);
      target.set(x, 0, z);
    }
    this.center = { x: x / this._width, y: z / this._depth };
    this.zoom = this._fitDistance() / (this._camera.position.distanceTo(target) || 1);
    this._moved();
    this._notifyViewChange();
  }
  _onResize() {
    const width = this.container.clientWidth || 1;
    const height = this.container.clientHeight || 1;
    const size = this._view_size;
    if (this._sized && size.width === width && size.height === height) {
      return;
    }
    this._sized = true;
    this._view_size = { width, height };
    this._renderer.setSize(width, height, false);
    this._camera.aspect = width / height;
    this._camera.updateProjectionMatrix();
    this._applyZoom();
    this._applyLimits();
    this._invalidate();
  }
  _textureSize() {
    const aspect = this.map?.aspect_ratio || this._width / this._depth || 1;
    const limit = Math.min(isMobileDevice() ? MOBILE_TEXTURE_SIZE : DESKTOP_TEXTURE_SIZE, this._renderer.capabilities.maxTextureSize || MOBILE_TEXTURE_SIZE);
    return aspect >= 1 ? { width: limit, height: Math.max(1, Math.round(limit / aspect)) } : { width: Math.max(1, Math.round(limit * aspect)), height: limit };
  }
  _renderMapImage() {
    if (this._image_frame_id !== null) {
      cancelAnimationFrame(this._image_frame_id);
    }
    this._image_frame_id = requestAnimationFrame(() => {
      this._image_frame_id = null;
      this._doRenderMapImage();
    });
  }
  /** Draw the textures. Resolves `false` only when the floor cannot be drawn. */
  async _doRenderMapImage() {
    if (!this.map?.raw_data || !this.parsed)
      return true;
    const generation = ++this._image_generation;
    const key = this._textureKey();
    this._pending_texture_key = key;
    const { width, height } = this._textureSize();
    const has_labels = !!this.parsed.svg.querySelector(`[${KIND_ATTR}="label"]`);
    const styled = this._styled_css;
    const has_spaces = !!styled || !!this.parsed.svg.querySelector(`[${KIND_ATTR}="space"]`);
    const svg_text = new XMLSerializer().serializeToString(this.parsed.svg);
    const [floor, labels, spaces] = await Promise.all([
      this._rasterise(svg_text, width, height, FLOOR_CSS),
      has_labels ? this._rasterise(svg_text, width, height, LABEL_CSS) : null,
      // Spaces are flat fills, so half the size loses only edge sharpness
      has_spaces ? this._rasterise(svg_text, Math.max(1, Math.round(width / 2)), Math.max(1, Math.round(height / 2)), `${SPACE_CSS}
${styled}`) : null
    ]);
    if (generation !== this._image_generation || this._destroyed) {
      return true;
    }
    this._pending_texture_key = null;
    if (!floor) {
      console.error("Failed to load map image");
      return false;
    }
    const current = this._textureKey();
    if (key !== current) {
      if (current !== this._texture_key)
        this._renderMapImage();
      return true;
    }
    this._setTextures(floor, spaces, labels);
    this._texture_key = key;
    return true;
  }
  _textureKey() {
    const svg = this.parsed?.svg;
    if (!svg)
      return "";
    return textureKey(svg, stylesReferTo3D(svg, this.styles_string));
  }
  /** Replace the textures. A layer with no canvas is not drawn. */
  _setTextures(floor, spaces, labels) {
    const label_size = labels && [labels.width, labels.height];
    const space_size = spaces && [spaces.width, spaces.height];
    this.map_image = floor ? { width: floor.width, height: floor.height } : null;
    this._texture?.dispose();
    this._texture = floor ? this._textureOf(floor) : null;
    for (const mesh of [this._floor, this._solid, this._glass]) {
      mesh.material.map = this._texture;
      mesh.material.needsUpdate = true;
    }
    this._floor.visible = !!floor;
    this._space_texture?.dispose();
    this._space_texture = null;
    if (spaces) {
      this._space_texture = this._textureOf(spaces);
      this._space_texture.premultiplyAlpha = true;
    }
    this._spaces.material.map = this._space_texture;
    this._spaces.material.needsUpdate = true;
    this._spaces.visible = !!spaces;
    this._clearLabels();
    this._layer_cells = { spaces: null };
    this._setLayerGeometry();
    this._invalidate();
    const generation = ++this._layer_generation;
    const current = () => generation === this._layer_generation && !this._destroyed;
    const space_texture = this._space_texture;
    if (space_texture && space_size) {
      this._cellsOf(space_texture, space_size[0], space_size[1]).then((spaces2) => {
        if (!current())
          return;
        this._layer_cells = { spaces: spaces2 };
        this._setLayerGeometry();
        this._invalidate();
      }).catch(() => void 0);
    }
    if (labels) {
      const release = () => {
        labels.width = 0;
        labels.height = 0;
      };
      this._labelled = this._findLabels(labels, current).then((kept) => {
        if (!kept)
          release();
      }, release);
    } else
      this._labelled = Promise.resolve();
  }
  /** The cells of a grid over a drawn layer that it has anything in, as runs */
  async _cellsOf(texture, width, height) {
    const scan = await this._scanCells(texture, width, height, LAYER_CELLS);
    if (!scan)
      return null;
    const { columns, rows, pixels } = scan;
    return {
      cell_u: scan.cell_u,
      cell_v: scan.cell_v,
      runs: coveredRuns(pixels, columns, rows, columns, rows)
    };
  }
  /**
   * Which cells of a grid over a drawn layer it has anything in. Each cell
   * is a square of texels, the smallest power of two that leaves at most
   * `max_cells` cells along the longer side. The GPU reads every texel of
   * each cell and marks the cell when any is not transparent, so nothing
   * faint is missed. Only the small grid is read back, without waiting on
   * the GPU. Resolves `null` when the pass could not be drawn.
   * @param width Size of the layer in texels
   * @returns A pixel a cell, row by row from the top, alpha above 0 for
   * a cell with anything in it
   */
  async _scanCells(texture, width, height, max_cells) {
    if (!width || !height)
      return null;
    let block = 1;
    while (Math.max(Math.ceil(width / block), Math.ceil(height / block)) > max_cells) {
      block *= 2;
    }
    const columns = Math.ceil(width / block);
    const rows = Math.ceil(height / block);
    const renderer = this._renderer;
    renderer.initTexture(texture);
    const pass = this._layerPass();
    pass.material.uniforms["layer"].value = texture;
    pass.material.uniforms["size"].value.set(width, height);
    pass.material.uniforms["block"].value = block;
    const target = new WebGLRenderTarget(columns, rows, {
      depthBuffer: false
    });
    const pixels = new Uint8Array(columns * rows * 4);
    const previous = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(target);
      renderer.render(pass.scene, this._camera);
    } finally {
      renderer.setRenderTarget(previous);
      pass.material.uniforms["layer"].value = null;
    }
    try {
      await renderer.readRenderTargetPixelsAsync(target, 0, 0, columns, rows, pixels);
    } finally {
      target.dispose();
    }
    if (!pixels[0])
      return null;
    return {
      columns,
      rows,
      block,
      cell_u: block / width,
      cell_v: block / height,
      pixels
    };
  }
  /**
   * Find the labels in the label layer and cut each out into a texture of
   * its own: the marks near enough to each other to be one label, with a
   * cell around them. A label's cut clears the cells of any other label
   * inside it, and each texture is filtered on its own.
   * @param current Whether the layer is still the one on show
   * @returns Whether the layer is kept as the labels' texture
   */
  async _findLabels(canvas, current) {
    const { width, height } = canvas;
    const scan_texture = new CanvasTexture(canvas);
    scan_texture.generateMipmaps = false;
    scan_texture.minFilter = LinearFilter;
    let scan = null;
    try {
      scan = await this._scanCells(scan_texture, width, height, LABEL_CELLS);
    } catch {
      scan = null;
    } finally {
      scan_texture.dispose();
    }
    if (!current())
      return false;
    scan ??= scanOnCpu(canvas, LABEL_CELLS);
    if (!scan)
      return false;
    const { columns, rows, block } = scan;
    const reach = this._labelReach(scan.cell_u, scan.cell_v);
    const { boxes, membership } = cellGroups(scan.pixels, columns, rows, reach);
    const cuts = boxes.map((box) => ({
      first_column: Math.max(0, box[0] - 1),
      first_row: Math.max(0, box[1] - 1),
      last_column: Math.min(columns - 1, box[2] + 1),
      last_row: Math.min(rows - 1, box[3] + 1)
    }));
    const area = cuts.reduce((sum, cut) => sum + (cut.last_column - cut.first_column + 1) * (cut.last_row - cut.first_row + 1) * block * block, 0);
    let parts;
    if (area > width * height) {
      const texture = this._textureOf(canvas);
      texture.premultiplyAlpha = true;
      parts = [{ region: [0, 0, 1, 1], texture, flat: true }];
    } else {
      parts = cuts.map((cut, id) => {
        const [first_column, first_row, last_column, last_row] = boxes[id];
        return __spreadProps(__spreadValues({}, this._cutLabel(canvas, scan, membership, cut, id)), {
          text: [
            first_column * block / width,
            first_row * block / height,
            Math.min(width, (last_column + 1) * block) / width,
            Math.min(height, (last_row + 1) * block) / height
          ]
        });
      });
    }
    this._clearLabels();
    this._label_parts = parts;
    this._label_cell = [scan.cell_u, scan.cell_v];
    this._label_reach = reach;
    this._label_layer_width = width;
    this._label_outline = this._outlineRadius(width);
    this._setLabels();
    this._invalidate();
    return !!parts[0]?.flat;
  }
  /**
   * Cells of the label grid apart that marks still belong to one label,
   * for cells of the given size, as a part of the layer
   */
  _labelReach(cell_u, cell_v) {
    const cell_metres = Math.min(cell_u * this._width, cell_v * this._depth) || 1;
    return Math.min(MAX_LABEL_REACH, Math.max(1, Math.ceil(LABEL_REACH / cell_metres)));
  }
  /**
   * Cut a label out of the label layer into a texture of its own. The
   * cells of other labels inside the cut are cleared, and the cells that
   * are the label's own are kept, for picking.
   */
  _cutLabel(canvas, scan, membership, cells, id) {
    const { width, height } = canvas;
    const { columns, block } = scan;
    const { first_column, first_row, last_column, last_row } = cells;
    const x = first_column * block;
    const y = first_row * block;
    const inner_width = Math.max(1, Math.min(width, (last_column + 1) * block) - x);
    const inner_height = Math.max(1, Math.min(height, (last_row + 1) * block) - y);
    const pad = this._outlineRadius(width);
    const cut = document.createElement("canvas");
    cut.width = inner_width + pad * 2;
    cut.height = inner_height + pad * 2;
    const context = cut.getContext("2d");
    context?.drawImage(canvas, x, y, inner_width, inner_height, pad, pad, inner_width, inner_height);
    const mask_columns = last_column - first_column + 1;
    const mask_rows = last_row - first_row + 1;
    const mask = new Uint8Array(mask_columns * mask_rows);
    for (let row = first_row; row <= last_row; row++) {
      for (let column = first_column; column <= last_column; column++) {
        const owner = membership[row * columns + column];
        if (owner === id) {
          mask[(row - first_row) * mask_columns + column - first_column] = 1;
        } else if (owner >= 0) {
          context?.clearRect(column * block - x + pad, row * block - y + pad, block, block);
        }
      }
    }
    outlineLabel(cut, pad);
    const texture = this._textureOf(cut);
    texture.premultiplyAlpha = true;
    return {
      region: [
        (x - pad) / width,
        (y - pad) / height,
        (x + inner_width + pad) / width,
        (y + inner_height + pad) / height
      ],
      texture,
      mask: {
        columns: mask_columns,
        rows: mask_rows,
        block,
        offset: pad,
        cells: mask
      },
      size: [cut.width, cut.height]
    };
  }
  /**
   * Most pixels wide the outline around a label is, in a label layer of
   * the given width: `LABEL_OUTLINE` on the map, at least a pixel
   */
  _outlineRadius(layer_width) {
    const texels_per_metre = layer_width / (this._width || 1);
    return Math.min(MAX_LABEL_OUTLINE, Math.max(1, Math.round(LABEL_OUTLINE * texels_per_metre)));
  }
  /**
   * Make a billboard for each label: a plane that shows its texture, the
   * size it is on the map, centred on its place, which is turned to face
   * the camera before each frame.
   */
  _setLabels() {
    for (const mesh of [...this._labels.children]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
      this._labels.remove(mesh);
    }
    const bounds = new Float64Array(this._label_parts.length * 6);
    this._label_parts.forEach((part, i) => {
      const { region, texture } = part;
      const [left, top, right, bottom] = region;
      const mesh = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial(__spreadProps(__spreadValues({}, PREMULTIPLIED_BLENDING), {
        map: texture,
        depthTest: false,
        depthWrite: false
      })));
      const width = (right - left) * this._width;
      const depth = (bottom - top) * this._depth;
      const x = (left + right) / 2 * this._width;
      const z = (top + bottom) / 2 * this._depth;
      mesh.scale.set(width, depth, 1);
      mesh.position.set(x, 0, z);
      mesh.renderOrder = 5;
      mesh.userData["part"] = part;
      if (part.flat)
        mesh.rotation.x = -Math.PI / 2;
      this._labels.add(mesh);
      const radius = Math.hypot(width, depth) / 2;
      bounds.set([
        x - radius,
        -radius,
        z - radius,
        x + radius,
        radius,
        z + radius
      ], i * 6);
    });
    this._label_bounds = bounds;
    this._faceLabels();
  }
  /** Turn the labels to face the camera, upright on the screen */
  _faceLabels() {
    for (const label of this._labels.children) {
      if (label.userData["part"].flat)
        continue;
      label.quaternion.copy(this._camera.quaternion);
    }
    this._labels.updateMatrixWorld(true);
  }
  /**
   * Hide each label whose text would be drawn over the text of a larger
   * one. The larger labels are placed first, and a label shows again once
   * the view has room for it.
   */
  _cullLabels() {
    const labels = this._labels.children;
    if (labels.length < 2)
      return;
    const { width, height } = this._view_size;
    const camera = this._camera;
    _label_right.setFromMatrixColumn(camera.matrixWorld, 0);
    _label_up.setFromMatrixColumn(camera.matrixWorld, 1);
    const boxes = [];
    for (const label of labels) {
      const part = label.userData["part"];
      if (part.flat)
        continue;
      const [left, top, right, bottom] = part.text ?? part.region;
      const [cut_left, cut_top, cut_right, cut_bottom] = part.region;
      _label_centre.copy(label.position).addScaledVector(_label_right, (left + right - cut_left - cut_right) / 2 * this._width).addScaledVector(_label_up, (cut_top + cut_bottom - top - bottom) / 2 * this._depth);
      const centre = _label_point.copy(_label_centre).project(camera);
      const x = (centre.x + 1) / 2 * width;
      const y = (1 - centre.y) / 2 * height;
      const side = _label_point.copy(_label_centre).addScaledVector(_label_right, (right - left) / 2 * this._width).project(camera);
      const half_width = Math.abs((side.x + 1) / 2 * width - x);
      const edge = _label_point.copy(_label_centre).addScaledVector(_label_up, (bottom - top) / 2 * this._depth).project(camera);
      const half_height = Math.abs((1 - edge.y) / 2 * height - y);
      boxes.push({
        label,
        box: [
          x - half_width,
          y - half_height,
          x + half_width,
          y + half_height
        ]
      });
    }
    const area = (box) => (box[2] - box[0]) * (box[3] - box[1]);
    boxes.sort((a, b) => area(b.box) - area(a.box));
    const placed = [];
    for (const { label, box } of boxes) {
      const covered = placed.some((other) => box[0] < other[2] && box[2] > other[0] && box[1] < other[3] && box[3] > other[1]);
      label.visible = !covered;
      if (!covered)
        placed.push(box);
    }
  }
  /** Remove the labels and their textures */
  _clearLabels() {
    for (const { texture } of this._label_parts)
      texture.dispose();
    this._label_parts = [];
    this._label_cell = null;
    this._setLabels();
  }
  /** The pass that finds the cells of a layer, made once and kept */
  _layerPass() {
    if (this._layer_pass)
      return this._layer_pass;
    const material = new ShaderMaterial({
      glslVersion: GLSL3,
      uniforms: {
        layer: { value: null },
        size: { value: new Vector2() },
        block: { value: 1 }
      },
      vertexShader: `void main() {
                gl_Position = vec4(position.xy, 0.0, 1.0);
            }`,
      // Rows of the texture run up from the bottom of the canvas
      fragmentShader: `uniform sampler2D layer;
            uniform vec2 size;
            uniform float block;
            out highp vec4 cell_colour;
            void main() {
                ivec2 cell = ivec2(gl_FragCoord.xy);
                int b = int(block);
                int w = int(size.x);
                int h = int(size.y);
                float found = 0.0;
                for (int dy = 0; dy < 1024; dy++) {
                    int y = cell.y * b + dy;
                    if (dy >= b || y >= h || found > 0.0) break;
                    for (int dx = 0; dx < 1024; dx++) {
                        int x = cell.x * b + dx;
                        if (dx >= b || x >= w) break;
                        if (texelFetch(layer, ivec2(x, h - 1 - y), 0).a > 0.0) {
                            found = 1.0;
                            break;
                        }
                    }
                }
                // Red marks that the cell was read, alpha that it holds anything
                cell_colour = vec4(1.0, 0.0, 0.0, found);
            }`,
      depthTest: false,
      depthWrite: false
    });
    const quad = new Mesh(new PlaneGeometry(2, 2), material);
    quad.frustumCulled = false;
    const scene = new Scene();
    scene.add(quad);
    this._layer_pass = { scene, material, quad };
    return this._layer_pass;
  }
  /**
   * Build quads for the space layer over only the cells it has anything
   * in, in metres on the map as it is now.
   */
  _setLayerGeometry() {
    for (const name of ["spaces"]) {
      this._layer_geometry[name]?.dispose();
      this._layer_geometry[name] = null;
      const cells = this._layer_cells[name];
      if (!cells)
        continue;
      const { cell_u, cell_v, runs } = cells;
      const positions = new Float32Array(runs.length * 12);
      const uvs = new Float32Array(runs.length * 8);
      const indices = [];
      runs.forEach(([row, first, last], i) => {
        const u0 = first * cell_u;
        const u1 = Math.min(1, (last + 1) * cell_u);
        const v0 = row * cell_v;
        const v1 = Math.min(1, (row + 1) * cell_v);
        const corners = [
          [u0, v0],
          [u1, v0],
          [u1, v1],
          [u0, v1]
        ];
        corners.forEach(([u, v], k) => {
          positions.set([u * this._width, 0, v * this._depth], (i * 4 + k) * 3);
          uvs.set([u, 1 - v], (i * 4 + k) * 2);
        });
        const first_vertex = i * 4;
        indices.push(first_vertex, first_vertex + 2, first_vertex + 1, first_vertex, first_vertex + 3, first_vertex + 2);
      });
      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new BufferAttribute(positions, 3));
      geometry.setAttribute("uv", new BufferAttribute(uvs, 2));
      geometry.setIndex(indices);
      geometry.computeBoundingSphere();
      this._layer_geometry[name] = geometry;
    }
    this._chooseLayerGeometry();
  }
  /**
   * Draw each layer over its cells, or over the whole floor when the view
   * is so far out that filtering a pixel of the layer reaches further than
   * the cell around what it has in it. That is measured at the furthest
   * corner of the map, along the floor where it is seen at an angle.
   */
  _chooseLayerGeometry() {
    const camera = this._camera;
    const height = this._renderer.getContext().drawingBufferHeight || 1;
    let footprint = 0;
    for (const [x, z] of [
      [0, 0],
      [this._width, 0],
      [this._width, this._depth],
      [0, this._depth]
    ]) {
      const distance = camera.position.distanceTo(_corner_point.set(x, 0, z));
      const across = 2 * distance * Math.tan(camera.fov * Math.PI / 360) / height;
      const along = camera.position.y > 0.01 ? across * distance / camera.position.y : Infinity;
      footprint = Math.max(footprint, along);
    }
    const reach = footprint * FILTER_REACH;
    for (const name of ["spaces"]) {
      const mesh = this._spaces;
      const cells = this._layer_cells[name];
      const geometry = this._layer_geometry[name];
      const cell = cells ? Math.min(cells.cell_u * this._width, cells.cell_v * this._depth) : 0;
      const target = geometry && reach <= cell ? geometry : this._floor.geometry;
      if (mesh.geometry !== target)
        mesh.geometry = target;
    }
  }
  /**
   * A texture of a canvas. The canvas is emptied once the GPU has it, as
   * nothing reads it again; a lost WebGL context draws the map again.
   */
  _textureOf(canvas) {
    const texture = new CanvasTexture(canvas);
    texture.onUpdate = () => {
      canvas.width = 0;
      canvas.height = 0;
    };
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = Math.min(MAX_ANISOTROPY, this._renderer.capabilities.getMaxAnisotropy());
    texture.minFilter = LinearMipmapLinearFilter;
    texture.magFilter = LinearFilter;
    return texture;
  }
  /**
   * Draw SVG text to a canvas of the given size with the applied styles and
   * extra CSS. Resolves `null` when the browser cannot draw it.
   */
  _rasterise(svg_text, width, height, css) {
    const doc = new DOMParser().parseFromString(svg_text, "image/svg+xml");
    const svg_element = doc.querySelector("svg");
    if (!svg_element)
      return Promise.resolve(null);
    if (!svg_element.getAttribute("viewBox")) {
      const attr_width = parseFloat(svg_element.getAttribute("width") || "");
      const attr_height = parseFloat(svg_element.getAttribute("height") || "");
      if (attr_width > 0 && attr_height > 0) {
        svg_element.setAttribute("viewBox", `0 0 ${attr_width} ${attr_height}`);
      }
    }
    if (svg_element.getAttribute("viewBox")) {
      svg_element.setAttribute("width", `${width}`);
      svg_element.setAttribute("height", `${height}`);
      svg_element.setAttribute("preserveAspectRatio", "none");
    }
    const style = doc.createElementNS(SVG_NS, "style");
    style.textContent = `${this.styles_string}
${css}`;
    svg_element.appendChild(style);
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg_element)], {
      type: "image/svg+xml"
    }));
    return new Promise((resolve) => {
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(url);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx)
          return resolve(null);
        ctx.drawImage(image, 0, 0, width, height);
        resolve(canvas);
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      image.src = url;
    });
  }
  /**
   * Draw the view, which has moved. A view that keeps moving counts as
   * moving until it has not moved for `SETTLE_DELAY`. A single move, such
   * as a jump to an element, does not, also when it changes the centre and
   * the zoom together.
   */
  _moved() {
    this._moved_since_frame = true;
    this._invalidate();
  }
  /** Draw again when the screen's pixel ratio changes, even if nothing moves */
  _watchPixelRatio() {
    this._pixel_ratio_query?.removeEventListener("change", this._onPixelRatioChange);
    this._pixel_ratio_query = typeof window.matchMedia === "function" ? window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`) : null;
    this._pixel_ratio_query?.addEventListener("change", this._onPixelRatioChange);
  }
  /**
   * Note a frame drawn after the view moved. What is under the pointer is
   * checked again after a single move, or once a moving view settles.
   */
  _noteMove(now) {
    if (!this._moved_since_frame)
      return;
    this._moved_since_frame = false;
    this._motion.frame(now);
    if (!this._motion.moving)
      this._queueHoverCheck();
  }
  /**
   * Follow a change of the screen's pixel ratio, such as when the window
   * moves to another screen. Called just before a frame is drawn, as
   * resizing the buffer empties it.
   */
  _applyPixelRatio() {
    const ratio = renderPixelRatio(window.devicePixelRatio);
    if (ratio !== this._renderer.getPixelRatio()) {
      this._renderer.setPixelRatio(ratio);
    }
  }
  _invalidate() {
    if (this._draw_frame_id !== null || this._destroyed)
      return;
    this._draw_frame_id = requestAnimationFrame((now) => {
      this._draw_frame_id = null;
      this._drawFrame(now);
    });
  }
  _drawFrame(now) {
    this._noteMove(now);
    this._applyPixelRatio();
    this._fitClipPlanes();
    this._chooseLayerGeometry();
    this._camera.updateMatrixWorld();
    this._faceLabels();
    this._cullLabels();
    this._renderer.render(this._scene, this._camera);
    this._updateOverlayPositions();
    if (this.debug)
      this._countDebugFrame(now);
  }
  /** Note the time and size of a frame that started at `start`, for debug mode */
  _countDebugFrame(start) {
    const info = this.debug_info;
    const end = performance.now();
    info.last_draw_ms = end - start;
    info.draw_calls = this._renderer.info.render.calls;
    info.triangles = this._renderer.info.render.triangles;
    this._debug_draw_count++;
    if (end - this._debug_count_start >= 1e3) {
      info.draws_last_second = this._debug_draw_count;
      this._debug_draw_count = 0;
      this._debug_count_start = end;
    }
  }
  /**
   * Screen position in CSS pixels of a point on the map at a height in metres.
   * @param view Size of the container in CSS pixels
   */
  _project(x, y, height, view, out) {
    out.set(x * this._width, height, y * this._depth);
    const visible = _view_point.copy(out).applyMatrix4(this._camera.matrixWorldInverse).z < 0;
    out.project(this._camera);
    const { width, height: view_height } = view;
    out.set((out.x + 1) / 2 * width, (1 - out.y) / 2 * view_height, visible ? 1 : 0);
    return out;
  }
  /**
   * CSS rotation that points an overlay along a heading on the map, as the
   * view shows it: projects a point a short step ahead and turns towards it.
   * @param screen Screen position of the overlay, from `_project`
   * @param out Scratch vector
   */
  _screenTurn(x, y, height, heading, screen, view, out) {
    const angle = heading * Math.PI / 180;
    const step = Math.max(this._width, this._depth) / 100;
    this._project(x + Math.sin(angle) * step / this._width, y - Math.cos(angle) * step / this._depth, height, view, out);
    if (!out.z)
      return "";
    const turn = Math.atan2(out.x - screen.x, screen.y - out.y) * 180 / Math.PI;
    return ` rotate(${turn.toFixed(1)}deg)`;
  }
  _updateOverlayPositions() {
    if (!this.map?.element_bounds)
      return;
    this._camera.updateMatrixWorld();
    const point = new Vector3();
    const ahead = new Vector3();
    const view = this._view_size;
    const setDisplay = (instance, value) => {
      if (instance.last_display === value)
        return;
      instance.last_display = value;
      instance.element.style.display = value;
    };
    const setTransform = (instance, value) => {
      if (instance.last_transform === value)
        return;
      instance.last_transform = value;
      instance.element.style.transform = value;
    };
    const setSize = (instance, w, h) => {
      const size = `${w} ${h}`;
      if (instance.last_size === size)
        return;
      instance.last_size = size;
      instance.element.style.width = w;
      instance.element.style.height = h;
    };
    for (const instance of this._overlay_instances) {
      const { overlay } = instance;
      if (overlay.min_zoom && this.zoom < overlay.min_zoom) {
        setDisplay(instance, "none");
        continue;
      }
      let bounds;
      let top = 0;
      if (typeof overlay.ref === "string") {
        bounds = this.map.element_bounds.get(overlay.ref);
        top = (this._top_by_id.get(overlay.ref) || 0) * this._lift;
      } else {
        bounds = __spreadValues({ w: 0, h: 0 }, overlay.ref);
      }
      if (!bounds) {
        setDisplay(instance, "none");
        continue;
      }
      if (overlay.type === "box" && bounds.w > 0 && bounds.h > 0) {
        let min_x = Infinity;
        let min_y = Infinity;
        let max_x = -Infinity;
        let max_y = -Infinity;
        let visible = true;
        const corners = [];
        const heights = !top ? [0] : overlay.top_face ? [top] : [0, top];
        for (const height of heights) {
          for (const [dx, dy] of [
            [0, 0],
            [1, 0],
            [1, 1],
            [0, 1]
          ]) {
            this._project(bounds.x + bounds.w * dx, bounds.y + bounds.h * dy, height, view, point);
            if (!point.z)
              visible = false;
            corners.push([point.x, point.y]);
            min_x = Math.min(min_x, point.x);
            min_y = Math.min(min_y, point.y);
            max_x = Math.max(max_x, point.x);
            max_y = Math.max(max_y, point.y);
          }
        }
        if (!visible) {
          setDisplay(instance, "none");
          continue;
        }
        setDisplay(instance, "");
        setTransform(instance, `translate(${min_x}px, ${min_y}px)`);
        setSize(instance, `${max_x - min_x}px`, `${max_y - min_y}px`);
        const clip = `polygon(${convexHull(corners).map(([x, y]) => `${(x - min_x).toFixed(1)}px ${(y - min_y).toFixed(1)}px`).join(", ")})`;
        if (instance.last_clip !== clip) {
          instance.last_clip = clip;
          instance.element.style.clipPath = clip;
        }
      } else {
        this._project(bounds.x + bounds.w / 2, bounds.y + bounds.h / 2, top, view, point);
        if (!point.z) {
          setDisplay(instance, "none");
          continue;
        }
        setDisplay(instance, "");
        setSize(instance, "", "");
        const scale = overlay.scale_with_zoom ? ` scale(${this.zoom})` : "";
        const turn = overlay.heading === void 0 ? "" : this._screenTurn(bounds.x + bounds.w / 2, bounds.y + bounds.h / 2, top, overlay.heading, point, view, ahead);
        setTransform(instance, `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)${scale}${turn}`);
      }
    }
    this.onOverlaysMoved?.();
  }
  /**
   * Position in the container, in CSS pixels, of a point on the floor of
   * the map (0 to 1), as last drawn. Nothing when it is behind the camera.
   */
  screenPoint(point) {
    const out = this._project(point.x, point.y, 0, this._view_size, _screen_point);
    return out.z ? { x: out.x, y: out.y } : null;
  }
  /**
   * What the pointer is over: where on the map, and which raised element.
   * @param labels Whether a label in the way counts, as the place on the
   * map it stands on. Actions look through labels, as they did when the
   * labels lay on the floor.
   */
  _hit(e, labels = false) {
    const rect = this.container.getBoundingClientRect();
    if (!rect.width || !rect.height)
      return null;
    const pointer = new Vector2((e.clientX - rect.left) / rect.width * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    this._camera.updateMatrixWorld();
    this._raycaster.setFromCamera(pointer, this._camera);
    if (labels && this._labels.children.length) {
      this._faceLabels();
      for (const hit of this._raycaster.intersectObjects(this._labels.children, false)) {
        if (!hit.object.visible)
          continue;
        const part = hit.object.userData["part"];
        const { mask, size } = part;
        if (!mask || !size || !hit.uv)
          continue;
        const column = Math.floor((hit.uv.x * size[0] - mask.offset) / mask.block);
        const row = Math.floor(((1 - hit.uv.y) * size[1] - mask.offset) / mask.block);
        if (column < 0 || column >= mask.columns)
          continue;
        if (row < 0 || row >= mask.rows)
          continue;
        if (!mask.cells[row * mask.columns + column])
          continue;
        const [left, top, right, bottom] = part.region;
        return {
          point: {
            x: left + hit.uv.x * (right - left),
            y: top + (1 - hit.uv.y) * (bottom - top)
          },
          footprint: null
        };
      }
    }
    const { ray } = this._raycaster;
    let best = null;
    const [floor] = this._raycaster.intersectObject(this._floor, false);
    if (floor) {
      best = {
        footprint: -1,
        distance: floor.distance,
        point: floor.point
      };
    }
    if (this._meshes && this._bounds) {
      for (const kind of ["solid", "glass"]) {
        const hit = intersectMesh(ray, this._meshes[kind], this._bounds[kind], kind === "glass");
        if (hit && (!best || hit.distance < best.distance))
          best = hit;
      }
    }
    if (!best)
      return null;
    return {
      point: {
        x: best.point.x / this._width,
        y: best.point.z / this._depth
      },
      footprint: this.footprints[best.footprint] || null
    };
  }
  /** The drawn element at a position: the raised one hit, or the top one painted there. */
  _shapeAt(hit) {
    if (!this.parsed)
      return null;
    const { shapes, view_box } = this.parsed;
    if (hit.footprint)
      return shapes[hit.footprint.shape] || null;
    const x = view_box.x + hit.point.x * view_box.width;
    const y = view_box.y + hit.point.y * view_box.height;
    const tolerance = this._unit * 0.15 / Math.max(1, this.zoom);
    for (let i = shapes.length - 1; i >= 0; i--) {
      if (shapeContains(shapes[i], x, y, tolerance) && !isHidden(shapes[i].element)) {
        return shapes[i];
      }
    }
    return null;
  }
  _onClick(e) {
    if (this._flat)
      return;
    const event = e;
    if (this.debug && !this._dragged) {
      const hit2 = this._hit(event, true);
      if (hit2) {
        const { x, y } = hit2.point;
        const id = elementAt(this.map?.element_bounds, hit2.point);
        const kind = hit2.footprint ? ` (${hit2.footprint.kind})` : "";
        console.log(`[MAP][DEBUG] Click at { x: ${x.toFixed(4)}, y: ${y.toFixed(4)} } on "${id || "no element"}"${kind}`);
      }
    }
    if (!this.onPick || this._dragged)
      return;
    const hit = this._hit(event, true);
    if (!hit)
      return;
    this.onPick({ point: hit.point, shape: this._shapeAt(hit), event });
  }
  _onPointerMove(e) {
    const down = this._pointer_down;
    if (e.buttons && down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) {
      this._dragged = true;
      if (!this.container.hasPointerCapture(e.pointerId)) {
        try {
          this.container.setPointerCapture(e.pointerId);
        } catch {
        }
      }
    }
    this._hover_pointer = { clientX: e.clientX, clientY: e.clientY };
    if (!e.buttons)
      this._queueHoverCheck();
  }
  /**
   * Check what is under the pointer on the next frame. Pointer events can
   * come faster than frames, so it is checked once a frame at most. It is
   * not checked while a press is held or the view moves; the release or
   * the end of the move checks it again.
   */
  _queueHoverCheck() {
    const wanted = this.onHover || this._has_hover_overlays || this._actions.length || this.debug;
    if (!wanted || this._hover_frame_id !== null || this._destroyed)
      return;
    if (this._flat)
      return;
    this._hover_frame_id = requestAnimationFrame(() => {
      this._hover_frame_id = null;
      const pointer = this._hover_pointer;
      if (!pointer || this._motion.moving || this._pointers.size)
        return;
      const hit = this._hit(pointer, true);
      if (this.onHover)
        this._setHover(hit ? this._shapeAt(hit) : null);
      this._showHoverOverlays(hit?.point || null);
      this._setPointed(hit?.point || null);
      if (this.debug) {
        this._setDebugPointer(hit?.point || null, hit?.footprint);
      }
    });
  }
  /** Note in debug mode what the pointer is over, and outline its element. */
  _setDebugPointer(point, footprint) {
    const info = this.debug_info;
    info.pointer = point;
    info.hover_id = point ? elementAt(this.map?.element_bounds, point) : "";
    info.surface = !point ? "" : footprint ? `${footprint.kind} ${footprint.base.toFixed(2)}\u2013${footprint.top.toFixed(2)} m <${footprint.element.tagName}>` : "floor";
    this._outlineDebug();
  }
  /**
   * Outline the element highlighted from the debug panel, or else the one
   * under the pointer.
   * @param force Draw the outline again for the same element, as after a refresh
   */
  _outlineDebug(force = false) {
    const id = this.debug ? this.debug_info.highlight_id || this.debug_info.hover_id : "";
    if (id === this._debug_outlined && !force)
      return;
    this._debug_outlined = id;
    this._setOutline(this._debug_highlight, this._debug_highlight_fill, id ? this._shapesOf(id) : []);
  }
  /** Line the map border and the bounds of every element, each at the height of its top. */
  _drawDebugBounds() {
    const positions = [];
    const colours = [];
    const box = (x, y, w, h, height, colour) => {
      const left = x * this._width;
      const right = (x + w) * this._width;
      const near = y * this._depth;
      const far = (y + h) * this._depth;
      const lift = height + HIGHLIGHT_LIFT;
      positions.push(...[left, lift, near, right, lift, near], ...[right, lift, near, right, lift, far], ...[right, lift, far, left, lift, far], ...[left, lift, far, left, lift, near]);
      for (let i = 0; i < 8; i++)
        colours.push(...colour);
    };
    box(0, 0, 1, 1, 0, DEBUG_BORDER_COLOUR);
    for (const [id, bounds] of this.map?.element_bounds || []) {
      const top = this._top_by_id.get(id) || 0;
      box(bounds.x, bounds.y, bounds.w, bounds.h, top, DEBUG_BOUNDS_COLOUR);
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
    geometry.setAttribute("color", new BufferAttribute(new Float32Array(colours), 3));
    this._debug_bounds.geometry.dispose();
    this._debug_bounds.geometry = geometry;
    this._debug_bounds.visible = true;
    this._invalidate();
  }
  /**
   * Mark the element under the pointer that a press would act on, and show
   * the pointer cursor over it.
   * @param point Position of the pointer on the map, 0 to 1 on each axis
   */
  _setPointed(point) {
    const action = point ? this._actionAt(point, (_) => _.events.some((event) => RELEASE_EVENTS.has(event))) : null;
    const ref = action && action.ref !== "*" ? action.ref : "";
    if (ref === this._pointed_ref)
      return;
    this._pointed_ref = ref;
    this.container.style.cursor = ref ? "pointer" : "";
    this._setOutline(this._pointed, this._pointed_fill, ref ? this._shapesOf(ref) : []);
    this._invalidate();
  }
  /** The shapes drawn by the element with an ID and by the elements inside it */
  _shapesOf(id) {
    if (!this._shapes_by_id) {
      const by_id = /* @__PURE__ */ new Map();
      const svg = this.parsed?.svg;
      for (const shape of this.parsed?.shapes || []) {
        let element = shape.element;
        while (element && element !== svg) {
          const element_id = element.getAttribute("id");
          if (element_id) {
            const list = by_id.get(element_id);
            if (list)
              list.push(shape);
            else
              by_id.set(element_id, [shape]);
          }
          element = element.parentElement;
        }
      }
      this._shapes_by_id = by_id;
    }
    return this._shapes_by_id.get(id) || [];
  }
  /**
   * The action to run for a position on the map: of the actions that
   * match, the one with the highest priority, then on the smallest element.
   */
  _actionAt(norm, matches) {
    if (!this.map?.element_bounds)
      return null;
    let best = null;
    let best_area = Number.POSITIVE_INFINITY;
    for (const action of this._actions) {
      if (!matches(action))
        continue;
      if (action.ref === "*") {
        if (!best)
          best = action;
        continue;
      }
      const bounds = this.map.element_bounds.get(action.ref);
      if (!bounds)
        continue;
      if (norm.x < bounds.x || norm.x > bounds.x + bounds.w || norm.y < bounds.y || norm.y > bounds.y + bounds.h) {
        continue;
      }
      const area = bounds.w * bounds.h;
      if (!best || best.ref === "*" || (action.priority || 0) > (best.priority || 0) || (action.priority || 0) === (best.priority || 0) && area < best_area) {
        best = action;
        best_area = area;
      }
    }
    return best;
  }
  /**
   * Show the overlays that are only shown on hover and whose element is
   * under the pointer.
   * @param point Position of the pointer on the map, 0 to 1 on each axis
   */
  _showHoverOverlays(point) {
    if (!this._has_hover_overlays)
      return;
    for (const instance of this._overlay_instances) {
      const { overlay } = instance;
      if (!overlay.hover)
        continue;
      let hovered = false;
      if (point && typeof overlay.ref === "string") {
        const bounds = this.map?.element_bounds.get(overlay.ref);
        hovered = !!bounds && point.x >= bounds.x && point.x <= bounds.x + bounds.w && point.y >= bounds.y && point.y <= bounds.y + bounds.h;
      }
      if (hovered === !!instance.hovered)
        continue;
      instance.hovered = hovered;
      instance.element.classList.toggle("map-overlay-hovered", hovered);
    }
  }
  _cancelHoverFrame() {
    if (this._hover_frame_id !== null) {
      cancelAnimationFrame(this._hover_frame_id);
    }
    this._hover_frame_id = null;
  }
  _setHover(shape) {
    if (shape === this._hover_shape)
      return;
    this._hover_shape = shape;
    this.onHover?.(shape);
  }
  _handleActionEvent(event_name, e) {
    if (!this.map?.element_bounds || this._flat)
      return;
    if (RELEASE_EVENTS.has(event_name) && this._dragged)
      return;
    const position = "changedTouches" in e ? e.changedTouches[0] : e;
    if (!position)
      return;
    const hit = this._hit(position);
    if (!hit)
      return;
    const norm = hit.point;
    const best = this._actionAt(norm, (_) => _.events.includes(event_name));
    if (!best)
      return;
    const now = Date.now();
    const debounce_key = `${best.ref}:${event_name}`;
    if (now - (this._action_last_triggered.get(debounce_key) || 0) < 300) {
      return;
    }
    this._action_last_triggered.set(debounce_key, now);
    best.callback(norm);
  }
  _notifyViewChange() {
    if (!this.onViewChange || this._notify_frame_id !== null)
      return;
    this._notify_frame_id = requestAnimationFrame(() => {
      this._notify_frame_id = null;
      this.onViewChange?.({
        zoom: this.zoom,
        center: __spreadValues({}, this.center)
      });
    });
  }
};

export {
  DEFAULT_TILT,
  textureKey,
  turnTarget,
  turnAbout,
  panCentre,
  cellGroups,
  strokeWidth,
  outlineLabel,
  nearestDrawn,
  coveredRuns,
  renderPixelRatio,
  multisampled,
  flatDistance,
  flattenedView,
  ViewMotion,
  convexHull,
  elementAt,
  shapeContains,
  Map3DViewer
};
//# debugId=e6af762c-5db6-543d-834c-e4bdcd307802
//# sourceMappingURL=chunk-32DO67SM.js.map
