export type Step = {
  label: string
  title: string
  text: string
  image: string
  alt: string
  target?: [number, number]
  tool?: 'grade' | 'size' | 'profile' | 'download'
}

const start: Step = {
  label: 'Start', title: 'Start a project',
  text: 'Open LUT Designer and tap the **+** in the middle of the bottom bar. You can start from Projects or the LUT Library.',
  image: '/screenshots/projects.webp', alt: 'Projects with the plus button in the bottom toolbar', target: [50, 92],
}
const pick = (text: string): Step => ({
  label: 'Import', title: 'Choose your shot',
  text: 'Tap **Import Photos or Videos from Library** or **Import from Files**. ' + text,
  image: '/guide/importmenu.webp', alt: 'Import menu with options for the photo library and Files', target: [50, 85],
})

export const guides: { slug: string, title: string, intro: string, steps: Step[] }[] = [
  {
    slug: 'apple-log-to-rec709',
    title: 'How to convert Apple Log to Rec.709 on iPhone',
    intro: 'Match the conversion to your recording, check the highlights and save a graded video for SDR playback.',
    steps: [
      start,
      pick('Select the original video. Check which Log profile you recorded with. If the camera already saved a Rec.709 look, skip the conversion.'),
      {
        label: 'Convert', title: 'Match the Log profile',
        text: 'In the editor, tap **LUTs**. Use the filter above the thumbnails to find the conversion for your clip. Select it once. The ocean clip here shows the controls.',
        image: '/guide/filter1.webp', alt: 'LUTs tab with Apple Log and Apple Log 2 filters above the previews', tool: 'profile',
      },
      {
        label: 'Check', title: 'Watch the brightest frame',
        text: 'Tap **Playback** and scrub through the shot. In this scene, look for texture in the white foam. If it disappears, tap **Basic** and lower **Highlights** a little. If the whole shot is too dark, raise **Exposure** in small steps.\nCompare with the LUTs switch off and on. Leave it on, then tap the **share icon**.',
        image: '/guide/oceanbasic.webp', alt: 'Ocean video with Playback, exposure and highlight controls', target: [87, 91],
      },
      {
        label: 'Export', title: 'Save the graded video',
        text: 'Select **File**. Leave Video Codec on **Match Source** to keep the same codec when available. Choose **Photos** or **Files**, then tap **Export Video**.\nPlay the saved clip. If you bring this copy into another editor, leave its Log conversion off to avoid applying the look twice.',
        image: '/guide/videoexport.webp', alt: 'File export showing Match Source, Photos, Files and Export Video', target: [17, 82],
      },
    ],
  },
  {
    slug: 'make-a-cube-lut',
    title: 'How to make a .cube LUT on iPhone or iPad',
    intro: 'Recreate the warm lights and cool shadows of Paris at dusk. Save the look as a color preset for your next shot.',
    steps: [
      start,
      pick('Choose a photo or video with detail in both light and dark areas. In our Paris photo, watch the bridge lights and the shadows under the arches.'),
      {
        label: 'Grade', title: 'Dial in the dusk look',
        text: 'Tap **Basic**. Start with Exposure and Contrast, then bring back detail in the highlights and shadows. Scroll down for Saturation and Color Boost. Try these settings from the Paris photo.',
        image: '/guide/basic.webp', alt: 'Paris at Dusk with the Basic adjustments open', target: [61, 85], tool: 'grade',
      },
      {
        label: 'Export', title: 'Switch from File to LUT',
        text: 'Tap the **share icon** at the bottom right of the editor. In the Export sheet, tap **LUT** next to File.\nA .cube file stores a color transformation. Highlights, Shadows and Color Boost can look slightly different. To keep effects like grain and bloom, also save the finished image or video under File.',
        image: '/guide/file.webp', alt: 'Export sheet with the LUT tab beside File', target: [40, 55],
      },
      {
        label: 'Size', title: 'Choose a grid size',
        text: 'Enter a name like **Paris at Dusk**. Check which sizes your camera, monitor or editor accepts, then tap the matching CUBE row. We used 33³ for the sample.',
        image: '/guide/cubeexport.webp', alt: 'Paris at Dusk export name with 17, 33 and 65 point CUBE options', tool: 'size',
      },
      {
        label: 'Save', title: 'Save and test your LUT',
        text: 'Tap **Save to Files**, pick a folder and tap **Save**. Load the .cube on a second shot in your editor or camera using the same input profile.\nCheck the darkest areas. If you lose detail, reduce Contrast in the original project and export again.',
        image: '/guide/share.webp', alt: 'iOS share sheet for the exported Paris at Dusk CUBE file', target: [40, 38], tool: 'download',
      },
    ],
  },
]
