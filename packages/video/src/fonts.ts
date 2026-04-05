import { loadFont as loadLora } from "@remotion/google-fonts/Lora";
import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";

const { fontFamily: fontSerif } = loadLora();
const { fontFamily: fontSans } = loadDMSans();
const { fontFamily: fontDisplay } = loadPlayfair();

export { fontSerif, fontSans, fontDisplay };
