import type { Meta, StoryObj } from '@storybook/angular/';
import { ButtonsComponent } from "./buttons.component";




export default {
    title: 'Components/Buttons',
    component: ButtonsComponent,
     parameters: {
    docs: {
      source: {
        state: 'open', // 👈 code will be expanded by default
      },
    },
  },
    tags: ['autodocs'],
    render:(args: ButtonsComponent) => ({
        props: {
            ...args
        }
    }),
}as Meta<ButtonsComponent>;

type ButtonsComponentStory = StoryObj<ButtonsComponent>;
export const Primary: ButtonsComponentStory = {
    args: {
        label:'Primary',
    }
};
export const Secondary: ButtonsComponentStory = {
    args:{
        label:'Secondary',
    }
}
export const Small: ButtonsComponentStory = {
  args: {
    label: 'Small Button',
    size: 'small',
  },
};

export const Medium: ButtonsComponentStory = {
  args: {
    label: 'Medium Button',
    size: 'medium',
  },
};

export const Large: ButtonsComponentStory = {
  args: {
    label: 'Large Button',
    size: 'large',
  },
};