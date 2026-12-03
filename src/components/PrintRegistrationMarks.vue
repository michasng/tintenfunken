<template>
  <div class="registration-marks" aria-hidden="true">
    <span class="registration-mark top-left"></span>
    <span class="registration-mark top-right"></span>
    <span class="registration-mark bottom-left"></span>
    <span class="registration-mark bottom-right"></span>
  </div>
</template>

<style scoped>
.registration-marks {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  color: #171717;
}

.registration-mark {
  position: absolute;
  width: 4mm;
  height: 4mm;
}

.registration-mark::before,
.registration-mark::after {
  position: absolute;
  top: 50%;
  left: 50%;
  content: '';
  background: currentcolor;
  transform: translate(-50%, -50%);
}

.registration-mark::before {
  width: 100%;
  height: 0.2mm;
}

.registration-mark::after {
  width: 0.2mm;
  height: 100%;
}

.top-left {
  top: 3mm;
  left: 3mm;
}

.top-right {
  top: 3mm;
  right: 3mm;
}

.bottom-left {
  bottom: 3mm;
  left: 3mm;
}

.bottom-right {
  right: 3mm;
  bottom: 3mm;
}
</style>
