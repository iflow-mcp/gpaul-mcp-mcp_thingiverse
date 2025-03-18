import Thingiverser from '@/class/thingiverser.class';
import { mcpServer } from '@/index';

mcpServer.tool('get-random-thing', 'Get random things from thingiverse', {}, async () => {
  const classInstance = new Thingiverser(process.env.APP_TOKEN as string);

  const things = await classInstance.getRandomThings();
  if (typeof things === 'string') {
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text: things,
        },
      ],
    };
  }
  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(things),
      },
    ],
  };
});
