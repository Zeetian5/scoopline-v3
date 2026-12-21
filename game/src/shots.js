export function stageShot(name, world){
  world.state.screen = name==='cover' ? 'cover' : name;
  return world.state;
}
