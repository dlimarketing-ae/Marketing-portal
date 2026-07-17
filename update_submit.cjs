const fs = require('fs');
let code = fs.readFileSync('src/components/RequestForm.tsx', 'utf8');

const searchPayload = `          files,
          priority,
          priorityComment
        })`;
const replacePayload = `          files,
          priority,
          priorityComment,
          deadline
        })`;
code = code.split(searchPayload).join(replacePayload);

const searchReset = `    setPriority(false);
    setPriorityComment("");`;
const replaceReset = `    setPriority(false);
    setPriorityComment("");
    setDeadline("");`;
code = code.split(searchReset).join(replaceReset);

fs.writeFileSync('src/components/RequestForm.tsx', code);
