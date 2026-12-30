console.log('from pre');
if (process.env.INPUT_FAIL === 'true') {
  console.log('::error::pre failed');
  process.exitCode = 5;
}
