// Override resolveJsonModule's heavy literal inference for the topojson asset
// with a clean Topology type — keeps tsc fast and gives us proper typing.
declare module 'world-atlas/countries-110m.json' {
  import type { Topology } from 'topojson-specification'
  const topology: Topology
  export default topology
}
