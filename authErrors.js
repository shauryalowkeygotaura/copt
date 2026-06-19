export function authMessage(code) {
  switch (code) {
    case 'auth/invalid-email':
      return "that's not a real email";
    case 'auth/email-already-in-use':
      return "that email's already taken";
    case 'auth/weak-password':
      return 'password too weak, needs 6+ chars';
    case 'auth/missing-password':
      return 'you forgot the password';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'wrong email or password, try again';
    case 'auth/too-many-requests':
      return 'too many tries, chill for a sec';
    case 'auth/network-request-failed':
      return 'no internet? check your connection';
    default:
      return 'something broke, try again';
  }
}
