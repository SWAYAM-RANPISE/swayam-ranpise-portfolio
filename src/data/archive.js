export const archiveConfig = {
  manifest: "data/manifest.json",
  boardById: {
    "42bafc9a1d098113a384e0e97fe00e5e": "storyboards/youtube/english/NVIDIA%20RISE.jpeg",
    "42bafc9a1d0981ec948acb8c305e2cd0": "storyboards/youtube/english/NVIDIA%20LEAK.jpeg",
    "42bafc9a1d098184b374ed2da0945d14": "storyboards/youtube/english/Balckrock.jpeg",
    "42bafc9a1d0981efae59faa189a2c6fe": "storyboards/youtube/english/WEWORK.jpeg",
    "42bafc9a1d098182a328c7dc11cee786": "storyboards/youtube/english/LONELINESS.jpeg",
    "42bafc9a1d0981ccba03c241e6d81d9d": "storyboards/youtube/english/UPI.jpeg",
    "42bafc9a1d098154b458d6601fa44da6": "storyboards/youtube/english/UK.jpeg",
    "42bafc9a1d098167a979e30c5eec9aa5": "storyboards/youtube/english/ATTENSION%20ECONOMY.jpeg",
    "42bafc9a1d0981e4b062c695e8367530": "storyboards/youtube/english/THE%20HUNT.jpeg",
    "42bafc9a1d09812fa555d5f5ffef2b01": "storyboards/youtube/english/USA.jpeg",
    "42bafc9a1d09812c80f9c6470458799c": "storyboards/youtube/english/STASI.jpeg",
    "42bafc9a1d098111ae32ce550b56a7bd": "storyboards/youtube/Hinglish/RAW.jpeg",
    "42bafc9a1d0981cf9ac9db395035f672": "storyboards/youtube/Hinglish/VIJAY%20.jpeg",
    "42bafc9a1d09818ab296e18324424875": "storyboards/youtube/Hinglish/SRK.jpeg",
    "42bafc9a1d0981038387f9b9e73a260c": "storyboards/youtube/Hinglish/INDIA%20GROWTH.jpeg",
    "42bafc9a1d0981cab457f6393ca73e06": "storyboards/youtube/Hinglish/Modern%20men.jpeg",
    "42bafc9a1d0981718c54c52c69788955": "storyboards/youtube/Hinglish/Nokia.jpeg",
    "42bafc9a1d098179b579e240f7b3742a": "storyboards/youtube/Hinglish/AI%20WAR.jpeg",
    "42bafc9a1d0981d78791f340cde0eb17": "storyboards/youtube/marathi/NCP%20SP.jpeg",
    "42bafc9a1d0981faa20ed9098d218d0a": "storyboards/youtube/marathi/Rohit%20.jpeg",
    "42bafc9a1d098113897ad36ecfad9142": "storyboards/youtube/marathi/PUNE.jpeg",
    "42cafc9a1d0981c99bb1cfb164b998b2": "storyboards/brands/amul-yeh-apna-hai-colour-storyboard.webp",
    "42cafc9a1d0981a0822ddc532d1eac78": "storyboards/brands/02-nerolac-rang-badalte-hain.png",
    "42cafc9a1d09813888e6ef0e75673086": "storyboards/brands/zomato-apno-ka-saath-colour-storyboard.webp",
    "42cafc9a1d09818f9d4fde40abca1f6d": "storyboards/brands/04-range-rover-sport-the-chase.png",
    "42cafc9a1d0981b09483e0384c7269d2": "storyboards/brands/05-apple-big-cinema-small-camera.png",
    "42cafc9a1d098150ae05c98c125485b9": "storyboards/brands/06-amazon-the-neighborhood-route.png",
    "42cafc9a1d0981bb8a1ffe63c3b9261c": "storyboards/brands/07-durex-a-christmas-surprise.png"
  }
};
export async function loadArchive(baseUrl = "/") {
  const response = await fetch(baseUrl + archiveConfig.manifest, { cache: "no-cache" });
  if (!response.ok) throw new Error("Archive manifest unavailable.");
  const manifest = await response.json();
  const chunks = await Promise.all(manifest.chunks.map(async chunk => {
    const result = await fetch(baseUrl + chunk.path, { cache: "no-cache" });
    if (!result.ok) throw new Error("Unable to load " + chunk.path);
    return result.json();
  }));
  const items = chunks.flat();
  if (items.length !== manifest.total) throw new Error("Archive integrity check failed.");
  return items;
}
