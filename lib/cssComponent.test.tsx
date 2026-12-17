import { describe, it, expect } from "vitest";
import { render, screen } from '@testing-library/react';
import { cssComponent } from './cssComponent';
import { createRef, type ComponentProps } from 'react';

const BASE_CLASSNAME = 'baseTestClassName';
const SECONDARY_CLASSNAME = 'secondaryTestClassName';
const TEST_ID = 'test-element';
const TEST_VAR = '--var-test';
const CssTest = cssComponent('div', BASE_CLASSNAME, {
    $secondaryClass: SECONDARY_CLASSNAME,
    _varTest: TEST_VAR,
});

function Component(props?: Partial<ComponentProps<typeof CssTest>>) {
    return (
        <CssTest data-testid={TEST_ID} {...props} />
    );
}

describe('cssComponent', () => {

    it('renders test element without error', () => {
        render(<Component />);

        expect(screen.getByTestId(TEST_ID)).toBeInTheDocument();
    });

    it('allows normal HTML props', () => {
        render(<Component
            id="test-id"
            onClick={() => {}}
            data-anything="could be anything"
            role="tab"
            aria-hidden="false"
        />);

        const div = screen.getByTestId(TEST_ID);

        expect(div.id).toBe('test-id');
        expect(div.dataset.anything).toBe('could be anything');
        expect(div.getAttribute('aria-hidden')).toBe('false');
    });

    it('forwards passed ref', () => {
        const ref = createRef<HTMLDivElement>();

        render(<Component ref={ref} />);

        const div = screen.getByTestId(TEST_ID);

        expect(div).toEqual(ref.current);
    });

    it('allows a component to have no variable configuration', () => {
        const NoCssVarsComponent = cssComponent('span', 'test');

        render(<NoCssVarsComponent id="testid">Test Text</NoCssVarsComponent>);

        const div = screen.getByText('Test Text');

        expect(div.id).toBe('testid');
    });

    describe('classNames and style', () => {
        it('sets className to the passed config class', () => {
            render(<Component />);
    
            const div = screen.getByTestId(TEST_ID);
    
            expect(div.className).toEqual(BASE_CLASSNAME);
            expect(div.classList.length).toBe(1);
        });

        it('allows additional classes to be passed to the component', () => {
            const OTHER_CLASSNAME = 'dynamic-classname';
            render(<Component className={OTHER_CLASSNAME} />);
    
            const div = screen.getByTestId(TEST_ID);
    
            expect(div).toHaveClass(BASE_CLASSNAME);
            expect(div).toHaveClass(OTHER_CLASSNAME);
            expect(div.classList.length).toBe(2);
        });

        it('passes along style object', () => {
            render(<Component style={{
                background: 'lightgreen',
                border: '10px dotted black',
            }} />);

            const div = screen.getByTestId(TEST_ID);

            expect(div.style.background).toBe('lightgreen');
            expect(div.style.border).toBe('10px dotted black');
        });
    });

    describe('className tests', () => {
        it('contains the secondary class if the prop is set to true', () => {
            render(<Component $secondaryClass />);
    
            expect(screen.getByTestId(TEST_ID)).toHaveClass(SECONDARY_CLASSNAME);
        });
    
        it('omits the secondary class if the prop is set to false', () => {
            render(<Component $secondaryClass={false} />);
    
            expect(screen.getByTestId(TEST_ID)).not.toHaveClass(SECONDARY_CLASSNAME);
        });
    
        it('omits the secondary class if the prop is omitted', () => {
            render(<Component />);
    
            expect(screen.getByTestId(TEST_ID)).not.toHaveClass(SECONDARY_CLASSNAME);
        });

        it('allows additional classes to be passed to the component in addition to configuration classes', () => {
            const OTHER_CLASSNAME = 'dynamic-classname';
            render(<Component $secondaryClass className={OTHER_CLASSNAME} />);
    
            const div = screen.getByTestId(TEST_ID);
    
            expect(div).toHaveClass(BASE_CLASSNAME);
            expect(div).toHaveClass(SECONDARY_CLASSNAME);
            expect(div).toHaveClass(OTHER_CLASSNAME);
            expect(div.classList.length).toBe(3);
        });
    });

    describe('css variable tests', () => {

        it('sets the CSS variable to a measurement if set', () => {
            render(<Component _varTest="-999rem" />);

            expect(screen.getByTestId(TEST_ID)).toHaveStyle({ [TEST_VAR]: '-999rem' });
        });

        it('sets the CSS variable to a color if set', () => {
            render(<Component _varTest="#ff00ff" />);

            expect(screen.getByTestId(TEST_ID)).toHaveStyle({ [TEST_VAR]: '#ff00ff' });
        });

        it('sets the CSS variable to a plain number if set', () => {
            render(<Component _varTest={6789} />);

            expect(screen.getByTestId(TEST_ID)).toHaveStyle({ [TEST_VAR]: '6789' });
        });

        it('omits the CSS variable if absent', () => {
            render(<Component />);

            expect(screen.getByTestId(TEST_ID)).toHaveStyle({ [TEST_VAR]: '' });
        });

        it('passes along additional style settings', () => {
            render(<Component _varTest="1rem" style={{
                background: 'lightgreen',
                border: '10px dotted black',
            }} />);

            const div = screen.getByTestId(TEST_ID);
            expect(div.style.getPropertyValue(TEST_VAR)).toBe('1rem');
            expect(div.style.getPropertyValue('background')).toBe('lightgreen');
            expect(div.style.getPropertyValue('border')).toBe('10px dotted black');
        });
    });

});
