
process.on('message', (msg) => {
  console.log('Message from parent:', msg);

  console.log("I am Child  ");

  const result = msg.task * 2;
  console.log('Result ::',result);
  process.send({ result });
});
