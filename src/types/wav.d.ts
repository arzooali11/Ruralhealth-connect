declare module "wav" {
  import { Writable } from "stream";

  export class Writer extends Writable {
    constructor(options: {
      channels: number;
      sampleRate: number;
      bitDepth: number;
    });
  }

  const wav: {
    Writer: typeof Writer;
  };

  export default wav;
}
