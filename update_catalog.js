const fs = require('fs');
let c = fs.readFileSync('src/components/MachineCatalog.astro', 'utf8');

c = c.replace(/<img\s+src=\{machine\.image\}\s+alt=\{machine\.name\}\s+class=\"w-full h-full object-contain group-hover:scale-105 transition-transform duration-500\"\s*\/>/g, 
`<img 
                src={machine.image} 
                alt={machine.name} 
                class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
              {machine.videoTeaserUrl && (
                <video 
                  src={machine.videoTeaserUrl}
                  class="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  muted
                  loop
                  playsinline
                  onmouseover="this.play()"
                  onmouseout="this.pause(); this.currentTime = 0;"
                ></video>
              )}`);

fs.writeFileSync('src/components/MachineCatalog.astro', c);
