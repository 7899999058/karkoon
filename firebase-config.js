/* Kaarkun - connection to Firebase, used only by Seed to Sprout requests.

   HOW TO SWITCH IT ON
   Firebase console -> Project settings -> Your apps -> Web app -> "SDK setup and configuration".
   Copy the block that starts with   const firebaseConfig = {   and ends with   };
   and paste it over the single line below. Leave the last line of this file as it is.

   Until that is done, Seed to Sprout shows "not switched on yet" and nothing is sent anywhere.
   These values identify the project; they are not a password. What protects the data is firestore.rules. */

const firebaseConfig = null;

export default firebaseConfig;
