import { render, screen, fireEvent } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import  MainTask  from '../src/tasks/components/MainTask';
import React from 'react';

describe('MainTask', () => {

  beforeEach(() => {
    render(<MainTask />);
  })

  it('muestra el listado de tareas limpio al comenzar', () => {
    const ulListTasks = screen.getByTestId('task-list-ul');
    expect(ulListTasks).toBeEmptyDOMElement();
  });
  
  it('si el input name esta vacio, se muestra un error y no se crea la tarea', async () => {
    const buttonCreate = screen.getByTestId('button-task-create');
    const ulListTasks = screen.getByTestId('task-list-ul');
    const errorsContainer = screen.getByTestId('errors-container');

    await userEvent.click(buttonCreate);

    expect(errorsContainer.children.length).toBeGreaterThan(0);
    expect(ulListTasks).toBeEmptyDOMElement();
  });

  it('al presionar el boton crear agrega la tarea y limpia el input', async () => {
    const inputName = screen.getByTestId('input-task-name');
    const buttonCreate = screen.getByTestId('button-task-create');
    const ulListTasks = screen.getByTestId('task-list-ul');
    const errorsContainer = screen.getByTestId('errors-container');

    await userEvent.type(inputName, "Test task");
    await userEvent.click(buttonCreate);

    expect(ulListTasks).toHaveTextContent("Test task");
    expect(errorsContainer).toBeEmptyDOMElement();
    expect(inputName).toHaveValue("");
  });

  it('no permite crear otra tarea con el mismo nombre y limpia el input', async () => {
    const inputName = screen.getByTestId('input-task-name');
    const buttonCreate = screen.getByTestId('button-task-create');
    const ulListTasks = screen.getByTestId('task-list-ul');
    const errorsContainer = screen.getByTestId('errors-container');

    await userEvent.type(inputName, "Test task");
    await userEvent.click(buttonCreate);

    await userEvent.type(inputName, "Test task");
    await userEvent.click(buttonCreate);

    expect(ulListTasks).toHaveTextContent("Test task");
    expect(errorsContainer).toHaveTextContent("ya existe");
    expect(inputName).toHaveValue("");
  });
});
