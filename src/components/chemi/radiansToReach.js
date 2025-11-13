export function radiansToReach(angleRadians) {
  // Normalize the input angle to the range 0 to 2π
  angleRadians = angleRadians % (2 * Math.PI);
  if (angleRadians < 0) {
    angleRadians += 2 * Math.PI;
  }

  var pos45InRadians = Math.PI / 4;
  var neg45InRadians = -Math.PI / 4;

  // We also need to consider the case where the negative angle is actually closer
  if (angleRadians > 1.5 * Math.PI) {
    neg45InRadians += 2 * Math.PI;
  }

  var distanceToPos45 = Math.abs(pos45InRadians - angleRadians);
  var distanceToNeg45 = Math.abs(neg45InRadians - angleRadians);

  if (distanceToPos45 < distanceToNeg45) {
    // If we are closer to 45 degrees
    return pos45InRadians;
  } else {
    // If we are closer to -45 degrees
    return neg45InRadians;
  }
}
