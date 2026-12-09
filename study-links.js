// Explicit links keep every flashcard, room and application auditable.
window.APDE_STUDY_LINKS = {
  Q1: {short:'Point sources', rooms:['fundamental','radial','poisson-eq'], related:[['Q3','Build a Green function from the point source'],['Q2','Uniqueness for the resulting boundary problem']]},
  Q2: {short:'Mean values', rooms:['meanvalue','maxprinciple','uniqueness'], related:[['Q3','Boundary data determine a harmonic function'],['Q6','Compare maximum-principle and energy uniqueness']]},
  Q3: {short:'Green functions', rooms:['green','poisson-formula','images'], related:[['Q1','Start with the fundamental solution'],['Q2','Use uniqueness and the boundary average']]},
  Q4: {short:'String model', rooms:['string-story','wave','heat-vs-wave'], related:[['Q5','Solve the model on the whole line'],['Q6','Use its energy on a bounded string']]},
  Q5: {short:'Travelling waves', rooms:['dalembert','reflection','forced'], related:[['Q4','Where the wave equation comes from'],['Q6','What changes when endpoints are present']]},
  Q6: {short:'Energy & uniqueness', rooms:['energy-wave','interval','neumann-wave'], related:[['Q4','Kinetic and elastic energy of the string'],['Q5','Construct solutions by reflection']]}
};
