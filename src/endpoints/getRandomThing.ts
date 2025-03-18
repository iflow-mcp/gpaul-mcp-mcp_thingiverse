import Thingiverser from '@/class/thingiverser.class';
import { mcpServer } from '@/index';

mcpServer.tool('get-random-thing', 'Get random things from thingiverse', {}, async () => {
  const thingiverser = new Thingiverser(process.env.APP_TOKEN as string);

  try {
    const things = await thingiverser.getRandomThings();

    if (typeof things === 'string') {
      return {
        isError: true,
        content: [{ type: 'text', text: things }],
      };
    }

    return {
      content: [{ type: 'text', text: JSON.stringify(things, null, 2) }],
    };
  } catch (error) {
    return {
      isError: true,
      content: [{ type: 'text', text: `Error fetching random things: ${error}` }],
    };
  }
});
